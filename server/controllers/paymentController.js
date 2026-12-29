import crypto from "crypto";
import mongoose from "mongoose";
import Razorpay from "razorpay";
import Car from "../models/Cars.js";
import RentalEnquiry from "../models/RentalEnquiry.js";
import User from "../models/User.js";
import {
  normalizeAadhaar,
  isValidAadhaar,
  normalizeDrivingLicense,
  isValidDrivingLicense,
} from "../utils/kyc.js";

/**
 * Razorpay payment flow (the standard secure flow):
 *
 * STEP 1 — createOrder (this file):
 *   Frontend sends car + dates. Backend calculates the price (never trust the
 *   client), creates a Razorpay order, saves an enquiry with paymentStatus
 *   "unpaid", and returns the order id + public key to the frontend.
 *
 * STEP 2 — Frontend opens Razorpay Checkout with that order id.
 *
 * STEP 3 — verifyPayment (this file):
 *   After the user pays, Razorpay returns order_id, payment_id and a
 *   signature. Backend re-creates the signature using the secret key and
 *   compares it. If it matches, the payment is authentic and we mark the
 *   enquiry as "paid" in MongoDB.
 */

const DAY_MS = 1000 * 60 * 60 * 24;

// Extra charge per rental day when the customer chooses a professional driver.
// Must match DRIVER_FEE_PER_DAY in client/src/pages/Booking.jsx (display only —
// the server always recalculates the real amount here).
const DRIVER_FEE_PER_DAY = 500;

// "2026-12-25" should be treated as a local calendar date, not UTC midnight.
function parseDateOnly(value) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00`);
  }
  return new Date(value);
}

// Development-only fallback so the booking/admin flow can be tested before
// Razorpay keys are added. Never enabled when NODE_ENV=production, and never
// used once real keys are configured.
function isMockPaymentMode() {
  const hasKeys = Boolean(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
  return !hasKeys && process.env.NODE_ENV !== "production";
}

// Create the Razorpay client only when needed, so the server can still start
// (and other features work) even if keys are not configured yet.
function getRazorpayClient() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    const err = new Error(
      "Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to server/.env"
    );
    err.statusCode = 503;
    throw err;
  }

  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

// POST /api/payments/create-order (logged-in user)
export const createOrder = async (req, res) => {
  try {
    const {
      carId,
      pickupDate,
      returnDate,
      pickupHub,
      dropHub,
      customerName,
      customerPhone,
      customerEmail,
      driveType,
      aadhaarNumber,
      drivingLicenseNumber,
    } = req.body;

    // ---- 1. Validate basic input ----
    if (!mongoose.Types.ObjectId.isValid(carId)) {
      return res.status(400).json({ success: false, message: "Valid carId is required" });
    }
    if (!pickupDate || !returnDate) {
      return res.status(400).json({ success: false, message: "Pickup and return dates are required" });
    }
    if (!pickupHub?.trim() || !dropHub?.trim()) {
      return res.status(400).json({ success: false, message: "Pickup and drop hubs are required" });
    }

    // "self" (default) or "driver". Older clients that don't send it get self-drive.
    const normalizedDriveType = driveType === undefined ? "self" : driveType;
    if (!["self", "driver"].includes(normalizedDriveType)) {
      return res.status(400).json({ success: false, message: "Invalid drive option" });
    }

    // KYC documents are mandatory for a rental booking.
    const normalizedAadhaar = normalizeAadhaar(aadhaarNumber);
    if (!normalizedAadhaar) {
      return res.status(400).json({ success: false, message: "Aadhaar number is required" });
    }
    if (!isValidAadhaar(normalizedAadhaar)) {
      return res.status(400).json({
        success: false,
        message: "Aadhaar number must be 12 digits and cannot start with 0 or 1",
      });
    }

    const normalizedLicense = normalizeDrivingLicense(drivingLicenseNumber);
    if (!normalizedLicense) {
      return res.status(400).json({ success: false, message: "Driving licence number is required" });
    }
    if (!isValidDrivingLicense(normalizedLicense)) {
      return res.status(400).json({
        success: false,
        message: "Driving licence must be 15 characters, e.g. KA0120230001234",
      });
    }

    // ---- 2. Validate dates and calculate rental days ----
    const start = parseDateOnly(pickupDate);
    const end = parseDateOnly(returnDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return res.status(400).json({ success: false, message: "Invalid date format" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (start < today) {
      return res.status(400).json({ success: false, message: "Pickup date cannot be in the past" });
    }

    const rentalDays = Math.ceil((end.getTime() - start.getTime()) / DAY_MS);
    if (!Number.isFinite(rentalDays) || rentalDays <= 0) {
      return res.status(400).json({ success: false, message: "Return date must be after pickup date" });
    }

    // ---- 3. Load the car and calculate the price on the server ----
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }
    if (!car.isAvailable) {
      return res.status(409).json({ success: false, message: "This car is currently unavailable" });
    }

    const baseFare = car.pricePerDay * rentalDays;
    const driverFee =
      normalizedDriveType === "driver" ? DRIVER_FEE_PER_DAY * rentalDays : 0;
    const estimatedFare = baseFare + driverFee;
    const securityDeposit = car.securityDeposit ?? 3000;
    const totalAmount = estimatedFare + securityDeposit;

    // Razorpay works in the smallest currency unit, so ₹1 = 100 paise.
    const amountInPaise = Math.round(totalAmount * 100);

    // ---- 4. Create the Razorpay order (or a simulated one in dev mode) ----
    const demoMode = isMockPaymentMode();
    let order;

    if (demoMode) {
      order = {
        id: `order_demo_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        amount: amountInPaise,
        currency: "INR",
      };
    } else {
      const razorpay = getRazorpayClient();
      try {
        order = await razorpay.orders.create({
          amount: amountInPaise,
          currency: "INR",
          receipt: `rcpt_${Date.now()}`, // max 40 chars
          notes: {
            carId: car._id.toString(),
            userId: req.user.id,
            carName: car.name,
            driveType: normalizedDriveType,
          },
        });
      } catch (rzpErr) {
        return res.status(502).json({
          success: false,
          message:
            rzpErr?.error?.description ||
            rzpErr?.message ||
            "Failed to create Razorpay order",
        });
      }
    }

    // ---- 5. Save the booking request with paymentStatus "unpaid" ----
    const enquiry = await RentalEnquiry.create({
      user: req.user.id,
      car: car._id,
      pickupDate: start,
      returnDate: end,
      pickupHub: pickupHub.trim(),
      dropHub: dropHub.trim(),
      rentalDays,
      driveType: normalizedDriveType,
      driverFee,
      estimatedFare,
      securityDeposit,
      customerName: (customerName || "").trim(),
      customerPhone: (customerPhone || "").trim(),
      customerEmail: (customerEmail || "").trim().toLowerCase(),
      customerAadhaar: normalizedAadhaar,
      customerDrivingLicense: normalizedLicense,
      status: "pending",
      paymentStatus: "unpaid",
      razorpayOrderId: order.id,
    });

    // Keep the customer's saved KYC profile in sync with what they entered.
    await User.updateOne(
      { _id: req.user.id },
      {
        $set: {
          aadhaarNumber: normalizedAadhaar,
          drivingLicenseNumber: normalizedLicense,
        },
      }
    );

    // Return the public key + order info. The secret key NEVER leaves the server.
    return res.status(201).json({
      success: true,
      message: demoMode
        ? "Demo payment order created (Razorpay keys not configured)"
        : "Payment order created",
      demoMode,
      keyId: demoMode ? null : process.env.RAZORPAY_KEY_ID,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      enquiry: {
        id: enquiry._id,
        rentalDays,
        driveType: enquiry.driveType,
        baseFare,
        driverFee,
        estimatedFare,
        securityDeposit,
        totalAmount,
        status: enquiry.status,
        paymentStatus: enquiry.paymentStatus,
      },
    });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ success: false, message: err.message });
  }
};

// POST /api/payments/verify (logged-in user)
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, enquiryId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !enquiryId) {
      return res.status(400).json({
        success: false,
        message: "Missing payment verification fields",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(enquiryId)) {
      return res.status(400).json({ success: false, message: "Invalid enquiry ID" });
    }

    const demoMode = isMockPaymentMode();

    if (demoMode) {
      // Only simulated orders created by this server can be verified in demo mode.
      if (
        !String(razorpay_order_id).startsWith("order_demo_") ||
        razorpay_signature !== "demo_signature"
      ) {
        return res.status(400).json({
          success: false,
          message: "Payment verification failed (invalid demo signature)",
        });
      }
    } else {
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return res.status(503).json({
          success: false,
          message: "Razorpay is not configured on the server",
        });
      }

      // Razorpay's documented signature formula:
      // HMAC_SHA256(order_id + "|" + payment_id, key_secret)
      const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      const expectedBuffer = Buffer.from(expectedSignature, "utf8");
      const receivedBuffer = Buffer.from(String(razorpay_signature), "utf8");

      // timingSafeEqual prevents timing attacks; lengths must match first.
      const isValid =
        expectedBuffer.length === receivedBuffer.length &&
        crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: "Payment verification failed (invalid signature)",
        });
      }
    }

    // Make sure this order belongs to the logged-in user.
    const enquiry = await RentalEnquiry.findOne({
      _id: enquiryId,
      user: req.user.id,
      razorpayOrderId: razorpay_order_id,
    });

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Booking not found for this payment",
      });
    }

    // Idempotent: verifying the same payment twice should not break anything.
    if (enquiry.paymentStatus !== "paid") {
      enquiry.paymentStatus = "paid";
      enquiry.razorpayPaymentId = razorpay_payment_id;
      enquiry.razorpaySignature = razorpay_signature;
      enquiry.paidAt = new Date();
      await enquiry.save();
    }

    const populated = await RentalEnquiry.findById(enquiry._id).populate(
      "car",
      "name category imageUrl pricePerDay securityDeposit transmission fuelType seats"
    );

    return res.status(200).json({
      success: true,
      message: "Payment verified. Your booking is confirmed.",
      enquiry: populated,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

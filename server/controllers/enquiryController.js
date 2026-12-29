import mongoose from "mongoose";
import RentalEnquiry from "../models/RentalEnquiry.js";

/**
 * Enquiry (booking request) endpoints.
 *
 * Important: new bookings are NOT created here.
 * They are created in paymentController.createOrder() together with a
 * Razorpay order, so every booking has a payment record from the start.
 */

const ALLOWED_STATUSES = new Set(["pending", "approved", "rejected", "completed"]);

// GET /api/enquiries/mine (logged-in customer)
// Returns only the current user's bookings, newest first.
export const getMyEnquiries = async (req, res) => {
  try {
    const enquiries = await RentalEnquiry.find({ user: req.user.id })
      .populate("car", "name category transmission fuelType pricePerDay securityDeposit imageUrl")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, enquiries });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/enquiries (admin only)
// Optional query: /api/enquiries?status=pending
export const getAllEnquiries = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && ALLOWED_STATUSES.has(req.query.status)) {
      filter.status = req.query.status;
    }

    const enquiries = await RentalEnquiry.find(filter)
      // populate replaces ObjectId references with the referenced document fields
      .populate("user", "name email phone")
      .populate("car", "name category pricePerDay securityDeposit isAvailable")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, enquiries });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/enquiries/:id/status (admin only)
// Body: { status: "approved" | "rejected" | "completed" | "pending", adminNote?: string }
export const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid enquiry ID" });
    }

    if (!ALLOWED_STATUSES.has(status)) {
      return res.status(400).json({ success: false, message: "Invalid enquiry status" });
    }

    const enquiry = await RentalEnquiry.findByIdAndUpdate(
      id,
      {
        status,
        // Only update adminNote when the admin actually sent one.
        ...(typeof adminNote === "string" ? { adminNote: adminNote.trim() } : {}),
      },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({ success: false, message: "Enquiry not found" });
    }

    return res.status(200).json({ success: true, enquiry });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

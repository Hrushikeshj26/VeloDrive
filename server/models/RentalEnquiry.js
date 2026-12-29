import mongoose from "mongoose";

// A RentalEnquiry is a booking request made by a customer for a car + dates.
// It also stores payment details from Razorpay so we can show a receipt later.
const rentalEnquirySchema = new mongoose.Schema(
  {
    // Who booked the car
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Which car is booked
    car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },

    // Rental period and pickup/drop details
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    pickupHub: { type: String, required: true, trim: true },
    dropHub: { type: String, required: true, trim: true },
    rentalDays: { type: Number, required: true, min: 1 },

    // Drive option chosen at checkout: "self" = customer drives,
    // "driver" = professional chauffeur service (driverFee is included in estimatedFare).
    driveType: { type: String, enum: ["self", "driver"], default: "self" },
    driverFee: { type: Number, default: 0, min: 0 },

    // Money is ALWAYS calculated on the server (never trust client amounts)
    estimatedFare: { type: Number, required: true, min: 0 },
    securityDeposit: { type: Number, required: true, min: 0 },

    // Identity documents submitted at booking time (snapshot of the customer)
    customerName: { type: String, trim: true, default: "" },
    customerPhone: { type: String, trim: true, default: "" },
    customerEmail: { type: String, trim: true, lowercase: true, default: "" },
    customerAadhaar: { type: String, trim: true, default: "" },
    customerDrivingLicense: { type: String, trim: true, uppercase: true, default: "" },

    // Booking lifecycle: admin approves/rejects/completes the request
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed"],
      default: "pending",
    },
    adminNote: { type: String, trim: true, default: "" },

    // Payment lifecycle (Razorpay)
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("RentalEnquiry", rentalEnquirySchema);

import mongoose from "mongoose";

const rentalEnquirySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    pickupHub: { type: String, required: true, trim: true },
    dropHub: { type: String, required: true, trim: true },
    rentalDays: { type: Number, required: true, min: 1 },
    estimatedFare: { type: Number, required: true, min: 0 },
    securityDeposit: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed"],
      default: "pending",
    },
    adminNote: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("RentalEnquiry", rentalEnquirySchema);

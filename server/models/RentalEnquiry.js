import mongoose from "mongoose";

const rentalEnquirySchema = new mongoose.Schema(
  {
    carId: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
    carName: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    dropoffLocation: { type: String, required: true },
    pickupDate: { type: String, required: true },
    returnDate: { type: String, required: true },
    totalDays: { type: Number, required: true },
    estimatedTotal: { type: Number, required: true },
    driveType: {
      type: String,
      enum: ["Self-Drive", "With Driver"],
      default: "Self-Drive",
    },
    customerPhone: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

export default mongoose.model("rentalEnquiry", rentalEnquirySchema);

import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Hatchback", "Sedan", "SUV", "Open-Top / Thar"],
      required: true,
    },
    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
      required: true,
    },
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "EV"],
      default: "Petrol",
    },
    seats: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    securityDeposit: { type: Number, default: 3000 },
    imageUrl: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("cars", carSchema);

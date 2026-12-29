import mongoose from "mongoose";

// Each document in the "cars" collection represents one rental vehicle.
const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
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
    seats: { type: Number, required: true, min: 1 },
    pricePerDay: { type: Number, required: true, min: 0 },
    securityDeposit: { type: Number, default: 3000, min: 0 },
    // Primary cover image used in listings and cards.
    imageUrl: { type: String, required: true, trim: true },
    // Extra gallery photos shown on the car details page.
    images: { type: [String], default: [] },
    isAvailable: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Model name is "Car" so other models (e.g. RentalEnquiry) can reference it
// with `ref: "Car"` and populate car details automatically.
export default mongoose.model("Car", carSchema);

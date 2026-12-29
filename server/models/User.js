import mongoose from "mongoose";

// Customer notification/preference toggles stored with the user account.
const userSettingsSchema = new mongoose.Schema(
  {
    emailUpdates: { type: Boolean, default: true },
    smsAlerts: { type: Boolean, default: false },
    bookingReminders: { type: Boolean, default: true },
    promotionalOffers: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true }, // Store bcrypt hash
    // KYC details needed for rental verification (submitted in Settings and
    // required when booking a car).
    aadhaarNumber: { type: String, default: "", trim: true },
    drivingLicenseNumber: { type: String, default: "", trim: true },
    role: { type: String, enum: ["user"], default: "user" },
    settings: {
      type: userSettingsSchema,
      default: () => ({
        emailUpdates: true,
        smsAlerts: false,
        bookingReminders: true,
        promotionalOffers: false,
      }),
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

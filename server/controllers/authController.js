import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Admin from "../models/Admin.js";
import {
  normalizeAadhaar,
  isValidAadhaar,
  normalizeDrivingLicense,
  isValidDrivingLicense,
} from "../utils/kyc.js";

/**
 * Auth flow (simple + beginner friendly):
 *
 * register/login -> verify credentials -> create JWT -> store in cookie.
 * The cookie is HTTP-only so JavaScript on the page cannot read it (safer).
 * Protected routes read this cookie in authMiddleware.js.
 */

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

function signAndSetCookie(res, payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "7d",
  });
  res.cookie("token", token, COOKIE_OPTIONS);
}

// Shape sent to the frontend so every auth response returns the same user fields.
function formatUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    aadhaarNumber: user.aadhaarNumber || "",
    drivingLicenseNumber: user.drivingLicenseNumber || "",
    settings: {
      emailUpdates: user.settings?.emailUpdates ?? true,
      smsAlerts: user.settings?.smsAlerts ?? false,
      bookingReminders: user.settings?.bookingReminders ?? true,
      promotionalOffers: user.settings?.promotionalOffers ?? false,
    },
  };
}

// POST /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone, and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // Never store plain passwords. bcrypt.hash creates a one-way hash.
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password: hashedPassword,
      role: "user",
    });

    signAndSetCookie(res, { id: user._id, email: user.email, role: "user" });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: formatUser(user),
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    signAndSetCookie(res, { id: user._id, email: user.email, role: "user" });

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      user: formatUser(user),
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/admin/login
export const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    const admin = await Admin.findOne({ username: username.trim() });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // Note: role "admin" is in the JWT, so requireAdmin can check it.
    signAndSetCookie(res, { id: admin._id, username: admin.username, role: "admin" });

    return res.status(200).json({
      success: true,
      message: "Logged in as admin",
      admin: { id: admin._id, username: admin.username, role: "admin" },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/auth/me
// Frontend calls this on page load to check "am I still logged in?".
export const getMe = async (req, res) => {
  try {
    // Not logged in (or expired token): return 200 with null so the frontend
    // can treat it as a normal "guest" state instead of a console error.
    if (!req.admin && !req.user) {
      return res.status(200).json({ success: true, user: null, admin: null });
    }

    if (req.admin) {
      const admin = await Admin.findById(req.admin.id).select("-password");
      if (!admin) {
        return res.status(404).json({ success: false, message: "Admin not found" });
      }

      return res.status(200).json({
        success: true,
        admin: { id: admin._id, username: admin.username, role: "admin" },
      });
    }

    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      user: formatUser(user),
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/auth/profile (logged-in customer)
// Updates the customer's name, email, phone and notification preferences.
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const {
      name,
      email,
      phone,
      settings,
      aadhaarNumber,
      drivingLicenseNumber,
    } = req.body;

    if (name !== undefined) {
      if (!String(name).trim()) {
        return res.status(400).json({ success: false, message: "Name cannot be empty" });
      }
      user.name = String(name).trim();
    }

    if (phone !== undefined) {
      if (!String(phone).trim()) {
        return res.status(400).json({ success: false, message: "Phone number cannot be empty" });
      }
      user.phone = String(phone).trim();
    }

    if (email !== undefined) {
      const normalizedEmail = String(email).toLowerCase().trim();
      if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
        return res.status(400).json({ success: false, message: "Please enter a valid email address" });
      }

      // Email is the login identifier, so it must stay unique across users.
      if (normalizedEmail !== user.email) {
        const existing = await User.findOne({
          email: normalizedEmail,
          _id: { $ne: user._id },
        });
        if (existing) {
          return res.status(409).json({
            success: false,
            message: "An account with this email already exists",
          });
        }
        user.email = normalizedEmail;
      }
    }

    if (aadhaarNumber !== undefined) {
      const normalizedAadhaar = normalizeAadhaar(aadhaarNumber);
      if (normalizedAadhaar && !isValidAadhaar(normalizedAadhaar)) {
        return res.status(400).json({
          success: false,
          message: "Aadhaar number must be 12 digits and cannot start with 0 or 1",
        });
      }
      user.aadhaarNumber = normalizedAadhaar;
    }

    if (drivingLicenseNumber !== undefined) {
      const normalizedLicense = normalizeDrivingLicense(drivingLicenseNumber);
      if (normalizedLicense && !isValidDrivingLicense(normalizedLicense)) {
        return res.status(400).json({
          success: false,
          message: "Driving licence must be 15 characters, e.g. KA0120230001234",
        });
      }
      user.drivingLicenseNumber = normalizedLicense;
    }

    // Only copy known boolean preference keys from the request body.
    if (settings && typeof settings === "object") {
      if (!user.settings) user.settings = {};
      const allowedKeys = [
        "emailUpdates",
        "smsAlerts",
        "bookingReminders",
        "promotionalOffers",
      ];
      for (const key of allowedKeys) {
        if (typeof settings[key] === "boolean") {
          user.settings[key] = settings[key];
        }
      }
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: formatUser(user),
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/auth/password (logged-in customer)
// Verifies the current password before saving a new bcrypt hash.
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters long",
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/logout
export const logout = (req, res) => {
  // Clear the cookie by setting an expired empty value.
  res.cookie("token", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    expires: new Date(0),
  });
  return res.status(200).json({ success: true, message: "Logged out" });
};

import mongoose from "mongoose";
import Car from "../models/Cars.js";

/**
 * Cars CRUD.
 * - Reading cars is public (customers browse the fleet).
 * - Creating / updating / deleting is protected with `requireAdmin`
 *   in server/routes/carRoutes.js.
 */

// Clean up the extra gallery image URLs: trim spaces, drop empty entries,
// remove duplicates, and skip the cover image (it is already shown first).
const normalizeImages = (images, coverImage) => {
  if (!Array.isArray(images)) return [];

  const result = [];
  for (const raw of images) {
    const url = typeof raw === "string" ? raw.trim() : "";
    if (!url || url === coverImage || result.includes(url)) continue;
    result.push(url);
  }
  return result;
};

// GET /api/cars
export const getCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, length: cars.length, data: cars });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/cars/:id
export const getCarById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid car ID" });
    }

    const car = await Car.findById(id);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    return res.status(200).json({ success: true, data: car });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/cars (admin only)
export const createCar = async (req, res) => {
  try {
    const imageUrl =
      typeof req.body.imageUrl === "string" ? req.body.imageUrl.trim() : req.body.imageUrl;

    const car = await Car.create({
      ...req.body,
      imageUrl,
      images: normalizeImages(req.body.images, imageUrl),
    });
    return res.status(201).json({ success: true, data: car });
  } catch (err) {
    // Mongoose validation errors have err.name === "ValidationError".
    const status = err.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ success: false, message: err.message });
  }
};

// PATCH /api/cars/:id (admin only)
// Used by "Manage Cars" to toggle availability and by "Edit Car" form.
export const updateCar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid car ID" });
    }

    // Build the update payload without accidentally wiping gallery images when
    // the request only touches other fields (e.g. toggling availability).
    const payload = { ...req.body };
    if (typeof payload.imageUrl === "string") {
      payload.imageUrl = payload.imageUrl.trim();
    }
    if (Array.isArray(payload.images)) {
      payload.images = normalizeImages(payload.images, payload.imageUrl);
    }

    // `new: true` returns the updated document, not the old one.
    // `runValidators` enforces schema rules (enum, required, min) on updates.
    const updatedCar = await Car.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedCar) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    return res.status(200).json({ success: true, data: updatedCar });
  } catch (err) {
    const status = err.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ success: false, message: err.message });
  }
};

// DELETE /api/cars/:id (admin only)
export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid car ID" });
    }

    const deletedCar = await Car.findByIdAndDelete(id);
    if (!deletedCar) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Car deleted successfully",
      data: deletedCar,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

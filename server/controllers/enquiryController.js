import mongoose from "mongoose";
import Car from "../models/Cars.js";
import RentalEnquiry from "../models/RentalEnquiry.js";

const ALLOWED_STATUSES = new Set(["pending", "approved", "rejected", "completed"]);

function calculateDays(pickupDate, returnDate) {
  const start = new Date(pickupDate);
  const end = new Date(returnDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : null;
}

export const createEnquiry = async (req, res) => {
  try {
    const { carId, pickupDate, returnDate, pickupHub, dropHub } = req.body;

    if (!mongoose.Types.ObjectId.isValid(carId)) {
      return res.status(400).json({ success: false, message: "Valid carId is required" });
    }

    const rentalDays = calculateDays(pickupDate, returnDate);
    if (!rentalDays) {
      return res.status(400).json({ success: false, message: "Return date must be after pickup date" });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }
    if (!car.isAvailable) {
      return res.status(409).json({ success: false, message: "Car is currently unavailable" });
    }

    const enquiry = await RentalEnquiry.create({
      user: req.user.id,
      car: car._id,
      pickupDate,
      returnDate,
      pickupHub,
      dropHub,
      rentalDays,
      estimatedFare: car.pricePerDay * rentalDays,
      securityDeposit: car.securityDeposit ?? 3000,
    });

    return res.status(201).json({ success: true, enquiry });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getMyEnquiries = async (req, res) => {
  try {
    const enquiries = await RentalEnquiry.find({ user: req.user.id })
      .populate("car", "name category transmission pricePerDay imageUrl")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, enquiries });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllEnquiries = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && ALLOWED_STATUSES.has(req.query.status)) {
      filter.status = req.query.status;
    }

    const enquiries = await RentalEnquiry.find(filter)
      .populate("user", "name email phone")
      .populate("car", "name category pricePerDay isAvailable")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, enquiries });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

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

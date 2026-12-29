import express from "express";
import {
  getMyEnquiries,
  getAllEnquiries,
  updateEnquiryStatus,
} from "../controllers/enquiryController.js";
import { requireUser, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer routes
// (New bookings are created in /api/payments/create-order with a Razorpay order)
router.get("/mine", requireUser, getMyEnquiries);

// Admin routes
router.get("/", requireAdmin, getAllEnquiries);
router.patch("/:id/status", requireAdmin, updateEnquiryStatus);

export default router;

import express from "express";
import {
  createEnquiry,
  getMyEnquiries,
  getAllEnquiries,
  updateEnquiryStatus,
} from "../controllers/enquiryController.js";
import { requireUser, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer routes
router.post("/", requireUser, createEnquiry);
router.get("/mine", requireUser, getMyEnquiries);

// Admin routes
router.get("/", requireAdmin, getAllEnquiries);
router.patch("/:id/status", requireAdmin, updateEnquiryStatus);

export default router;

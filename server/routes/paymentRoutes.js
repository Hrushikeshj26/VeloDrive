import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = express.Router();

// Both routes require a logged-in customer (JWT cookie with role "user").
router.post("/create-order", requireUser, createOrder);
router.post("/verify", requireUser, verifyPayment);

export default router;

import express from "express";
import { createCar } from "../controllers/carsController.js";
import { requireAdim } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAdim, createCar);

export default router;

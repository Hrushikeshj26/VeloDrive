import express from "express";
import {
  createCar,
  getCars,
  updateCar,
} from "../controllers/carsController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAdmin, createCar);
router.get("/", getCars);
router.put("/:id", updateCar);

export default router;

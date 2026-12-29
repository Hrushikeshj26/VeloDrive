import express from "express";
import {
  createCar,
  getCars,
  getCarById,
  updateCar,
  deleteCar,
} from "../controllers/carsController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public reads
router.get("/", getCars);
router.get("/:id", getCarById);

// Admin-only writes
router.post("/", requireAdmin, createCar);
router.patch("/:id", requireAdmin, updateCar); // used by frontend (toggle availability + edit)
router.put("/:id", requireAdmin, updateCar); // alias for tools/curl users
router.delete("/:id", requireAdmin, deleteCar);

export default router;

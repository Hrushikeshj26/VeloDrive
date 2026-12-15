import express from "express";
import { createCar } from "../controllers/carsController.js";

const router = express.Router();

router.route("/").post(createCar);

export default router;

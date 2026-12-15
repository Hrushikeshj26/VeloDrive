import express, { json } from "express";
import carRoutes from "./routes/carRoutes.js";

const app = express();

app.use(json());

app.use("/api/cars", carRoutes);

app.get("/", (res) => {
  res.status(200).json({
    success: true,
    message: "Backend Running Smoothly....",
  });
});

export default app;

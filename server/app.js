import express, { json } from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";

const app = express();

app.use(json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);

app.get("/", (res) => {
  res.status(200).json({
    success: true,
    message: "Backend Running Smoothly....",
  });
});

export default app;

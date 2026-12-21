import express, { json } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js"

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/enquiries", enquiryRoutes)
app.get("/", (res) => {
  res.status(200).json({
    success: true,
    message: "Backend Running Smoothly....",
  });
});

export default app;

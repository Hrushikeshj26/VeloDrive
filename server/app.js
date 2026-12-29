// Express application setup (routes, middleware, CORS).
// Keeping app setup separate from server.js makes the app easier to test/learn.
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();

// Allow the React dev server to call this API AND receive cookies.
// `credentials: true` is required because auth uses HTTP-only cookies.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON request bodies and cookies (cookies hold the JWT token).
app.use(express.json());
app.use(cookieParser());

// Health-check route so you can quickly verify the API is up.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "VeloDrive backend is running",
  });
});

// Feature routes
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/payments", paymentRoutes);

// Any unknown route returns a clean JSON 404 instead of Express HTML.
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

export default app;

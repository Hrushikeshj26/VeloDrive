import express, { json } from "express";

const app = express();

app.use(json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend Running Smoothly....",
  });
});

export default app;

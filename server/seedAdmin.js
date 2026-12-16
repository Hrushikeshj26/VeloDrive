import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const username = "admin";
  const exists = await Admin.findOne({ username });

  if (exists) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("admin@1234", 10);
  await Admin.create({ username, password: hashedPassword });

  console.log("Seeded Admin= username: admin | password: admin@1234");
  process.exit(0);
};

seed();

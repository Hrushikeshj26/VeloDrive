import mongoose from "mongoose";

// Connect once when the server starts.
// If the DB connection fails we throw, so server.js can stop the process
// instead of running an API that cannot read/write any data.
const connDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    throw err;
  }
};

export default connDB;

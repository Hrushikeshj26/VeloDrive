import mongoose from "mongoose";

const connDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully...");
  } catch (e) {
    console.log("Connection Failed!!!", e.message);
  }
};

export default connDB;

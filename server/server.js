import { configDotenv } from "dotenv";
import app from "./app.js";
import connDB from "./config/db.js";

configDotenv();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connDB();
    app.listen(PORT, () => {
      console.log(`Server Running on PORT: ${PORT}`);
    });
  } catch (e) {
    console.log("Server Connection Failed!!", e.message);
    process.exit(1);
  }
};

startServer();

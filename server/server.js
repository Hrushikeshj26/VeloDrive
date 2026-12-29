// Entry point of the backend server.
// `dotenv/config` MUST be imported first so process.env values are available
// before other modules (like app.js) are evaluated.
import "dotenv/config";
import app from "./app.js";
import connDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer();

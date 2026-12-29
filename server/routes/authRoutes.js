import express from "express";
import {
  registerUser,
  loginUser,
  loginAdmin,
  getMe,
  updateProfile,
  changePassword,
  logout,
} from "../controllers/authController.js";
import {
  optionalAuth,
  requireUser,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin/login", loginAdmin);
router.get("/me", optionalAuth, getMe);
router.patch("/profile", requireUser, updateProfile);
router.patch("/password", requireUser, changePassword);
router.post("/logout", logout);

export default router;

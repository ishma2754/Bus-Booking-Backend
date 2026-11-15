import express from "express";
import {
  continueAsGuest,
  googleAuth,
  login,
  logout,
  me,
  refresh,
  register,
} from "../controllers/auth.js";
import { verifyToken } from "../middleware/verify.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/guest", continueAsGuest);
router.post("/google", googleAuth);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", verifyToken, me);

export default router;

import express from "express";
import { body, validationResult } from "express-validator";

import {
  registerUser,
  loginUser,
  getUserProfile,
  logoutUser,
} from "../controllers/user.controller.js";

import { authUser } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * 🧪 VALIDATION HANDLER
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

/**
 * 🔓 REGISTER USER
 */
router.post(
  "/register",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("firstname")
      .isLength({ min: 3 })
      .withMessage("First name must be at least 3 characters"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validate,
  registerUser
);

/**
 * 🔓 LOGIN USER
 */
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validate,
  loginUser
);

/**
 * 🔐 PROTECTED ROUTES
 */
router.get("/profile", authUser, getUserProfile);
router.post("/logout", authUser, logoutUser);

export default router;

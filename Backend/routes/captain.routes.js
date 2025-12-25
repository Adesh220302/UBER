import express from "express";
import { body, validationResult } from "express-validator";

import {
  registerCaptain,
  loginCaptain,
  getCaptainProfile,
  logoutCaptain,
} from "../controllers/captain.controller.js";

import { authCaptain } from "../middlewares/auth.middleware.js";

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
 * 🔓 REGISTER CAPTAIN
 */
router.post(
  "/register",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("firstname")
      .isLength({ min: 2 })
      .withMessage("First name must be at least 2 characters"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("phone")
      .isLength({ min: 10 })
      .withMessage("Phone number must be valid"),
  ],
  validate,
  registerCaptain
);

/**
 * 🔓 LOGIN CAPTAIN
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
  loginCaptain
);

/**
 * 🔐 PROTECTED ROUTES
 */
router.get("/profile", authCaptain, getCaptainProfile);
router.post("/logout", authCaptain, logoutCaptain);

export default router;

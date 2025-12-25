import User from "../models/user.model.js";
import { createUser } from "../services/user.service.js";
import BlacklistToken from "../models/blacklistToken.model.js";

/**
 * REGISTER USER
 */
export const registerUser = async (req, res) => {
  try {
    const { firstname, lastname, email, phone, password } = req.body;

    const user = await createUser({
      firstname,
      lastname,
      email,
      phone,
      password,
    });

    const token = user.generateAuthToken();

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: false, // true in production (HTTPS)
        sameSite: "lax",
      })
      .json({
        message: "User registered successfully",
        user: {
          id: user._id,
          fullname: user.fullname,
          email: user.email,
          phone: user.phone,
        },
        token,
      });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * LOGIN USER
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = user.generateAuthToken();

    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      })
      .json({
        message: "Login successful",
        user: {
          id: user._id,
          fullname: user.fullname,
          email: user.email,
          phone: user.phone,
        },
        token,
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET USER PROFILE
 * (auth middleware must attach req.user)
 */
export const getUserProfile = async (req, res) => {
  try {
    res.status(200).json({
      user: {
        id: req.user._id,
        fullname: req.user.fullname,
        email: req.user.email,
        phone: req.user.phone,
        socketId: req.user.socketId,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * LOGOUT USER
 */

export const logoutUser = async (req, res) => {
  try {
    const token =
      req.cookies?.token ||
      req.headers.authorization?.split(" ")[1];

    if (token) {
      await BlacklistToken.create({ token });
    }

    res
      .clearCookie("token")
      .status(200)
      .json({ message: "User logged out successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


import Captain from "../models/captain.model.js";
import { createCaptain } from "../services/captain.service.js";
import BlacklistToken from "../models/blacklistToken.model.js";


/**
 * REGISTER CAPTAIN
 */
export const registerCaptain = async (req, res) => {
  try {
    const { firstname, lastname, email, phone, password } = req.body;

    const captain = await createCaptain({
      firstname,
      lastname,
      email,
      phone,
      password,
    });

    const token = captain.generateAuthToken();

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: false, // true in production
        sameSite: "lax",
      })
      .json({
        message: "Captain registered successfully",
        captain: {
          id: captain._id,
          fullname: captain.fullname,
          email: captain.email,
          phone: captain.phone,
          status: captain.status,
        },
        token,
      });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * LOGIN CAPTAIN
 */
export const loginCaptain = async (req, res) => {
  try {
    const { email, password } = req.body;

    const captain = await Captain.findOne({ email }).select("+password");

    if (!captain) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await captain.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = captain.generateAuthToken();

    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      })
      .json({
        message: "Captain login successful",
        captain: {
          id: captain._id,
          fullname: captain.fullname,
          email: captain.email,
          phone: captain.phone,
          status: captain.status,
        },
        token,
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET CAPTAIN PROFILE
 * (auth middleware must attach req.captain)
 */
export const getCaptainProfile = async (req, res) => {
  try {
    res.status(200).json({
      captain: {
        id: req.captain._id,
        fullname: req.captain.fullname,
        email: req.captain.email,
        phone: req.captain.phone,
        status: req.captain.status,
        location: req.captain.location,
        socketId: req.captain.socketId,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * LOGOUT CAPTAIN
 */

export const logoutCaptain = async (req, res) => {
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
      .json({ message: "Captain logged out successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

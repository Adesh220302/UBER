import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import Captain from "../models/captain.model.js";
import BlacklistToken from "../models/blacklistToken.model.js";

/**
 * 🔐 COMMON TOKEN EXTRACTOR
 */
const getToken = (req) => {
  return (
    req.cookies?.token ||
    req.headers.authorization?.split(" ")[1]
  );
};

/**
 * 🚫 CHECK BLACKLIST TOKEN
 */
const isTokenBlacklisted = async (token) => {
  const blacklisted = await BlacklistToken.findOne({ token });
  return !!blacklisted;
};

/**
 * 👤 USER AUTH MIDDLEWARE
 */
export const authUser = async (req, res, next) => {
  try {
    const token = getToken(req);

    if (!token) {
      return res.status(401).json({ message: "Please login first" });
    }

    if (await isTokenBlacklisted(token)) {
      return res.status(401).json({ message: "Token expired, login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "user") {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/**
 * 🚖 CAPTAIN AUTH MIDDLEWARE
 */
export const authCaptain = async (req, res, next) => {
  try {
    const token = getToken(req);

    if (!token) {
      return res.status(401).json({ message: "Please login first" });
    }

    if (await isTokenBlacklisted(token)) {
      return res.status(401).json({ message: "Token expired, login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "captain") {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    const captain = await Captain.findById(decoded.id);

    if (!captain) {
      return res.status(401).json({ message: "Captain not found" });
    }

    req.captain = captain;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

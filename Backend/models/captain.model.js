import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const captainSchema = new mongoose.Schema(
  {
    fullname: {
      firstname: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
      },
      lastname: {
        type: String,
        trim: true,
      },
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    socketId: {
      type: String,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive",
    },

    location: {
      ltd: {
        type: Number,
      },
      lng: {
        type: Number,
      },
    },
  },
  { timestamps: true }
);

/* 🔐 Hash Password */
captainSchema.methods.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

/* 🔑 Generate JWT */
captainSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { id: this._id, role: "captain" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

/* 🔍 Compare Password */
captainSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("Captain", captainSchema);

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    fullname: {
      firstname: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
      },
      lastname: {
        type: String,
        trim: true,
        minlength: 3,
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
      minlength: 8,
      select: false,
    },

    socketId: {
      type: String,
    },
  },
  { timestamps: true }
);

/* 🔐 Hash Password */
userSchema.methods.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

/* 🔑 Generate JWT */
userSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { id: this._id, role: "user" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

/* 🔍 Compare Password */
userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema);

import User from "../models/user.model.js";

/**
 * Create User
 */
export const createUser = async ({ firstname, lastname, email, phone, password }) => {
  if (!firstname || !email || !phone || !password) {
    throw new Error("All required fields must be provided");
  }

  const existingUser = await User.findOne({
    $or: [{ email }, { phone }],
  });

  if (existingUser) {
    throw new Error("User already exists with email or phone");
  }

  const user = new User({
    fullname: {
      firstname,
      lastname,
    },
    email,
    phone,
  });

  user.password = await user.hashPassword(password);

  await user.save();

  return user;
};

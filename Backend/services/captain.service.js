import Captain from "../models/captain.model.js";

/**
 * CREATE CAPTAIN
 */
export const createCaptain = async ({
  firstname,
  lastname,
  email,
  phone,
  password,
}) => {
  if (!firstname || !email || !phone || !password) {
    throw new Error("All required fields must be provided");
  }

  const existingCaptain = await Captain.findOne({
    $or: [{ email }, { phone }],
  });

  if (existingCaptain) {
    throw new Error("Captain already exists with email or phone");
  }

  const captain = new Captain({
    fullname: {
      firstname,
      lastname,
    },
    email,
    phone,
  });

  captain.password = await captain.hashPassword(password);

  await captain.save();

  return captain;
};

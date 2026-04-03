import User from "../models/userModels/userModel.js";
import bcrypt from 'bcryptjs';

//User Create
export const createUser = async (req, res) => {
  try {
    // hash password
    const hashedPassword = await bcrypt.hash(String(req.body.password), 6);
    req.body.password = hashedPassword;

    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get User Information
export const getUsers = async (req, res) => {
  try {

    const users = await User.find()
      .populate("department")
      .populate("designation");

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Get Current Logged-in User
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("department")
      .populate("designation");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

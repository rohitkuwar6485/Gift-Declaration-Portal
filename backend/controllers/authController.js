import User from "../models/userModels/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//Login for User 
export const login = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        // Check for missing fields
        if (!email || !password || !role) {
            return res.json({ success: false, message: 'Email, Password, and Role are required' });
        }

        //Find User
        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        // Optionally check if selected role matches actual role
        if (user.role !== role) {
            return res.status(403).json({ message: "Selected role does not match your account" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role, employeeId: user.employeeId },
            process.env.JWT_SECRET,
            { expiresIn: "1d" } // token valid for 1 day
        );

        // Set cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                role: user.role,
                employeeId: user.employeeId
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Logout user
export const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0), // immediately expire the cookie
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
    path: '/'
  });

  res.status(200).json({ message: 'Logout successful' });
};
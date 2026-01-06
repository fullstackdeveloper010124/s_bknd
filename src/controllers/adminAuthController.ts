import { Request, Response } from 'express';
import User from "../models/User";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";

export const loginAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    console.log('Admin login attempt with email:', email);

    // Validate input
    if (!email || !password) {
      console.log('Login failed: Email and password are required');
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      console.log('Login failed: User not found with email:', email);
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    console.log('User found:', user.email);

    // Check if user has admin privileges
    if (user.role !== 'teacher' && user.role !== 'admin') {
      console.log('Login failed: User does not have admin privileges:', email);
      res.status(403).json({ message: "Access denied. Admin privileges required." });
      return;
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password match result:', isMatch);
    
    if (!isMatch) {
      console.log('Login failed: Invalid password for user:', email);
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.log('Login failed: JWT secret not configured');
      res.status(500).json({ message: "JWT secret not configured" });
      return;
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      jwtSecret,
      { expiresIn: "7d" }
    );

    console.log('Admin login successful for user:', email);
    
    res.status(200).json({
      message: "Admin login successful",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role
      },
      token
    });
  } catch (error: any) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
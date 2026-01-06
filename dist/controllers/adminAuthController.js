"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginAdmin = void 0;
const User_1 = __importDefault(require("../models/User"));
const bcrypt = __importStar(require("bcryptjs"));
const jwt = __importStar(require("jsonwebtoken"));
const loginAdmin = async (req, res) => {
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
        const user = await User_1.default.findOne({ email });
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
        const token = jwt.sign({ id: user._id, role: user.role }, jwtSecret, { expiresIn: "7d" });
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
    }
    catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
exports.loginAdmin = loginAdmin;
//# sourceMappingURL=adminAuthController.js.map
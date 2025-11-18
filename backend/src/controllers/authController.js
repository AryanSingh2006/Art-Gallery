import { User } from "../models/userModel.js";
import { signAccessToken, signRefreshToken } from "../utils/jwtUtil.js";
import cookieOptions from "../utils/cookieOptions.js";
import {
  ACCESS_TOKEN_COOKIE_MAXAGE,
  REFRESH_TOKEN_COOKIE_MAXAGE,
} from "../constants.js";

// User Register
export const userRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
    });

    await user.save();

    // Create tokens
    const accessToken = signAccessToken({ _id: user._id, email: user.email });
    const refreshToken = signRefreshToken({ _id: user._id });

    // Set cookies
    res.cookie("accessToken", accessToken, cookieOptions(ACCESS_TOKEN_COOKIE_MAXAGE));
    res.cookie("refreshToken", refreshToken, cookieOptions(REFRESH_TOKEN_COOKIE_MAXAGE));

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

// User Login
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check password (basic comparison - should use bcrypt in production)
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Create tokens
    const accessToken = signAccessToken({ _id: user._id, email: user.email });
    const refreshToken = signRefreshToken({ _id: user._id });

    // Set cookies
    res.cookie("accessToken", accessToken, cookieOptions(ACCESS_TOKEN_COOKIE_MAXAGE));
    res.cookie("refreshToken", refreshToken, cookieOptions(REFRESH_TOKEN_COOKIE_MAXAGE));

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

// User Logout
export const userLogout = async (req, res) => {
  try {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Logout failed", error: error.message });
  }
};
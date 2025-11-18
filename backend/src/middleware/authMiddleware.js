import { verifyAccessToken } from "../utils/jwtUtil.js";
import { User } from "../models/userModel.js";

export const authMiddleware = (req, res, next) => {
  try {
    // Get token from cookies
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Verify token
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token", error: error.message });
  }
};

// Admin Middleware - Check if user is admin
export const adminMiddleware = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can access this resource" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Error checking admin status", error: error.message });
  }
};

export default authMiddleware;

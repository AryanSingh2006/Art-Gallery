import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Database Configuration
export const DB_NAME = "artgallery";
export const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
export const PORT = process.env.PORT || 8000;

// JWT Configuration
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
export const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || "15m";
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
export const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY || "7d";

// Cookie Configuration
export const ACCESS_TOKEN_COOKIE_MAXAGE =
  (process.env.ACCESS_TOKEN_COOKIE_MAXAGE && Number(process.env.ACCESS_TOKEN_COOKIE_MAXAGE)) || 1000 * 60 * 15; // 15 minutes
export const REFRESH_TOKEN_COOKIE_MAXAGE =
  (process.env.REFRESH_TOKEN_COOKIE_MAXAGE && Number(process.env.REFRESH_TOKEN_COOKIE_MAXAGE)) || 7 * 24 * 60 * 60 * 1000; // 7 days

// Cloudinary Configuration
export const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME;
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

// Upload Configuration
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp"];

// CORS Configuration
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";

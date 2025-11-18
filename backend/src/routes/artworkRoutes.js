import express from "express";
import {
  createArtwork,
  getAllArtworks,
  getArtworkById,
  getArtworksByCategory,
  deleteArtwork,
} from "../controllers/artworkController.js";
import authMiddleware, { adminMiddleware } from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();

// Public Routes
router.get("/", getAllArtworks);
router.get("/:id", getArtworkById);
router.get("/category/:category", getArtworksByCategory);

// Admin Routes (Protected)
router.post("/", authMiddleware, adminMiddleware, upload.single("image"), createArtwork);
router.delete("/:id", authMiddleware, adminMiddleware, deleteArtwork);

export default router;

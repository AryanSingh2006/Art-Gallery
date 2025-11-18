import { Artwork } from "../models/artworkModel.js";
import uploadToCloudinary from "../utils/uploadUtil.js";
import cloudinary from "../config/cloudinary.js";

// Create Artwork (Admin Only)
export const createArtwork = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Check if file exists
    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    // Upload to Cloudinary
    const uploadResult = await uploadToCloudinary(
      req.file.buffer,
      `${Date.now()}-${req.file.originalname}`
    );

    // Create artwork
    const artwork = new Artwork({
      title,
      description,
      imageUrl: uploadResult.secure_url,
      category,
      createdBy: req.user._id, // From auth middleware
    });

    await artwork.save();

    res.status(201).json({
      message: "Artwork created successfully",
      artwork,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create artwork",
      error: error.message,
    });
  }
};

// Get All Artworks (Public)
export const getAllArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find()
      .populate("createdBy", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Artworks fetched successfully",
      artworks,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch artworks",
      error: error.message,
    });
  }
};

// Get Single Artwork (Public)
export const getArtworkById = async (req, res) => {
  try {
    const { id } = req.params;

    const artwork = await Artwork.findById(id).populate(
      "createdBy",
      "username email"
    );

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    res.status(200).json({
      message: "Artwork fetched successfully",
      artwork,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch artwork",
      error: error.message,
    });
  }
};

// Get Artworks by Category (Public)
export const getArtworksByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const artworks = await Artwork.find({ category })
      .populate("createdBy", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: `Artworks in ${category} category fetched successfully`,
      artworks,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch artworks by category",
      error: error.message,
    });
  }
};

// Delete Artwork (Admin Only)
export const deleteArtwork = async (req, res) => {
  try {
    const { id } = req.params;

    const artwork = await Artwork.findById(id);

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    // Check if user is the creator (admin)
    if (artwork.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only delete your own artworks" });
    }

    // Delete from Cloudinary
    if (artwork.imageUrl) {
      // Extract public_id from Cloudinary URL
      const publicId = artwork.imageUrl.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(`art-gallery/${publicId}`);
    }

    // Delete from database
    await Artwork.findByIdAndDelete(id);

    res.status(200).json({
      message: "Artwork deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete artwork",
      error: error.message,
    });
  }
};

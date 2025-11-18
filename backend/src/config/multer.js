import multer from "multer";
import { MAX_FILE_SIZE } from "../constants.js";

// Configure storage (using memory storage for direct upload to Cloudinary)
const storage = multer.memoryStorage();

// File filter
const fileFilter = (req, file, cb) => {
  // Check MIME type
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

// Multer configuration
const upload = multer({
  storage: storage,
  limits: {
    fileSize: MAX_FILE_SIZE, // 10MB
  },
  fileFilter: fileFilter,
});

export default upload;

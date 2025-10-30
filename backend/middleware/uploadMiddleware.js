// backend/middleware/uploadMiddleware.js
import multer from "multer";
import path from "path";

// Configure where to store and how to name uploaded images
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/"); // Folder where files go
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}${path.extname(file.originalname)}`); // e.g. 1730112829123.jpg
  },
});

// Filter only image types
const fileFilter = (req, file, cb) => {
  const allowed = /jpg|jpeg|png|gif/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) cb(null, true);
  else cb(new Error("Only image files are allowed!"));
};

// Create the multer upload instance
const upload = multer({
  storage,
  fileFilter,
});

export default upload;

import {
  getUserProfile,
  loginUser,
  registerUser,
  updateUserProfile,
} from "../controllers/auth.controller";
import express from "express";
import { upload } from "../middlewares/upload.middleware";
import { protect } from "../middlewares/auth.middleware";
import { uploadImageToCloudinary } from "../config/cloudinary";
const router = express.Router();

// auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

router.post("/upload-image", upload.single("image"), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: "No file uploaded" });
    return;
  }

  try {
    const uploadResult = await uploadImageToCloudinary({
      buffer: req.file.buffer,
      mimetype: req.file.mimetype,
    });

    res.status(200).json(uploadResult);
    return;
  } catch (error) {
    res.status(500).json({
      message:
        error instanceof Error ? error.message : "Failed to upload image",
    });
  }
});

export default router;

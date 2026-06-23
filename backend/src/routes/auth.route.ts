import {
  getUserProfile,
  loginUser,
  registerUser,
  updateUserProfile,
} from "../controllers/auth.controller";
import express from "express";
import { upload } from "../middlewares/upload.middleware";
import { protect } from "../middlewares/auth.middleware";
const router = express.Router();

// auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

router.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: "No file uploaded" });
    return;
  } else {
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
      req.file.filename
    }`;

    res.status(200).json({ imageUrl });
    return;
  }
});

export default router;

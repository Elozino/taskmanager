import multer from "multer";
import { Request } from "express";
import { FileFilterCallback } from "multer";
import path from "path";
import fs from 'fs'

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

interface CustomFile extends Express.Multer.File {
  mimetype: string;
}

const fileFilter = async (
  req: Request,
  file: CustomFile,
  cb: FileFilterCallback
): Promise<void> => {
  const allowedTypes = ["image/jpg", "image/jpeg", "image/png"]; 

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg, .jpg, .png files are allowed"));
  }
};

const upload = multer({ storage, fileFilter });

export { upload };

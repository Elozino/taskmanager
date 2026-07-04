import multer from "multer";
import { Request } from "express";
import { FileFilterCallback } from "multer";

interface CustomFile extends Express.Multer.File {
  mimetype: string;
}

const fileFilter = async (
  req: Request,
  file: CustomFile,
  cb: FileFilterCallback
): Promise<void> => {
  const allowedTypes = ["image/jpg", "image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg, .jpg, .png, .webp files are allowed"));
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export { upload };

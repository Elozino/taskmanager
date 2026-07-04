import { describe, it, expect } from "vitest";
import express, { NextFunction, Request, Response } from "express";
import request from "supertest";

import { upload } from "@/middlewares/upload.middleware";

const createApp = () => {
  const app = express();

  app.post("/upload", upload.single("file"), (req, res) => {
    res.status(200).json({ message: "uploaded", filename: req.file?.originalname });
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(400).json({ message: err.message });
  });

  return app;
};

describe("Upload Middleware", () => {
  const app = createApp();

  it.each(["image/jpeg", "image/png", "image/webp"])(
    "accepts %s files",
    async (mimetype) => {
      const res = await request(app)
        .post("/upload")
        .attach("file", Buffer.from("fake-image-bytes"), {
          filename: "photo.img",
          contentType: mimetype,
        });

      expect(res.status).toBe(200);
      expect(res.body.filename).toBe("photo.img");
    }
  );

  it("rejects disallowed mimetypes", async () => {
    const res = await request(app)
      .post("/upload")
      .attach("file", Buffer.from("not an image"), {
        filename: "notes.txt",
        contentType: "text/plain",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Only .jpeg, .jpg, .png, .webp files are allowed");
  });

  it("rejects files over the 5MB size limit", async () => {
    const oversized = Buffer.alloc(6 * 1024 * 1024);

    const res = await request(app)
      .post("/upload")
      .attach("file", oversized, {
        filename: "big.png",
        contentType: "image/png",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/File too large/i);
  });
});

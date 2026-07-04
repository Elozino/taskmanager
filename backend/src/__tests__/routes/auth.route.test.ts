import { beforeEach, describe, it, expect, vi } from "vitest";
import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";
process.env.ADMIN_INVITE_TOKEN = "test-token";

const uploadImageToCloudinaryMock = vi.hoisted(() => vi.fn());

vi.mock("@/config/cloudinary", () => ({
  uploadImageToCloudinary: uploadImageToCloudinaryMock,
}));

import userModel from "@/models/user.model";
import authRoute from "@/routes/auth.route";

const createApp = () => {
  const app = express();
  app.use(express.json());
  app.use("/api/auth", authRoute);
  return app;
};

const createTestUser = async (overrides = {}) => {
  return userModel.create({
    name: "Route Test User",
    email: `route-${Date.now()}@example.com`,
    password: "hashedpassword",
    role: "member",
    ...overrides,
  });
};

const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET!, { expiresIn: "1d" });
};

describe("Auth Routes", () => {
  const app = createApp();

  beforeEach(() => {
    uploadImageToCloudinaryMock.mockReset();
  });

  describe("POST /api/auth/register", () => {
    it("registers a new user via route", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Route User",
          email: `route-register-${Date.now()}@example.com`,
          password: "password123",
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
      expect(res.body.name).toBe("Route User");
    });
  });

  describe("POST /api/auth/login", () => {
    it("logs in via route", async () => {
      const email = `route-login-${Date.now()}@example.com`;
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Login Route User",
          email,
          password: "password123",
        });

      const res = await request(app)
        .post("/api/auth/login")
        .send({ email, password: "password123" });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
    });

    it("returns 401 for wrong credentials via route", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({
          email: "nonexistent-route@example.com",
          password: "wrongpassword",
        });

      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/auth/profile", () => {
    it("returns profile with valid token via route", async () => {
      const user = await createTestUser({
        email: `route-profile-${Date.now()}@example.com`,
      });
      const token = generateToken(user._id.toString());

      const res = await request(app)
        .get("/api/auth/profile")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.email).toBe(user.email);
    });

    it("returns 401 without token via route", async () => {
      const res = await request(app).get("/api/auth/profile");
      expect(res.status).toBe(401);
    });
  });

  describe("POST /api/auth/upload-image", () => {
    it("uploads an image to Cloudinary via route", async () => {
      uploadImageToCloudinaryMock.mockResolvedValue({
        imageUrl: "https://res.cloudinary.com/demo/image/upload/avatar.png",
        publicId: "stellarops/profiles/avatar",
      });

      const res = await request(app)
        .post("/api/auth/upload-image")
        .attach("image", Buffer.from("fake-image"), {
          filename: "avatar.png",
          contentType: "image/png",
        });

      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        imageUrl: "https://res.cloudinary.com/demo/image/upload/avatar.png",
        publicId: "stellarops/profiles/avatar",
      });
      expect(uploadImageToCloudinaryMock).toHaveBeenCalledWith({
        buffer: expect.any(Buffer),
        mimetype: "image/png",
      });
    });

    it("returns 400 when no image is uploaded", async () => {
      const res = await request(app).post("/api/auth/upload-image");

      expect(res.status).toBe(400);
      expect(res.body.message).toBe("No file uploaded");
      expect(uploadImageToCloudinaryMock).not.toHaveBeenCalled();
    });
  });
});

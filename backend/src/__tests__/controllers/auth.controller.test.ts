import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

// We need to set up env before importing models
process.env.JWT_SECRET = "test-secret";
process.env.ADMIN_INVITE_TOKEN = "test-token";

import userModel from "@/models/user.model";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from "@/controllers/auth.controller";

const createApp = () => {
  const app = express();
  app.use(express.json());

  app.post("/api/auth/register", registerUser);
  app.post("/api/auth/login", loginUser);
  app.get("/api/auth/profile", (req, res, next) => {
    // Simulate protect middleware by setting req.user
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
      userModel.findById(decoded.id).select("-password").then((user) => {
        if (!user) {
          res.status(404).json({ message: "User not found" });
          return;
        }
        (req as any).user = user;
        next();
      });
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  }, getUserProfile);
  app.put("/api/auth/profile", (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
      userModel.findById(decoded.id).select("-password").then((user) => {
        if (!user) {
          res.status(404).json({ message: "User not found" });
          return;
        }
        (req as any).user = user;
        next();
      });
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  }, updateUserProfile);

  return app;
};

describe("Auth Controller", () => {
  const app = createApp();

  describe("POST /api/auth/register", () => {
    it("registers a new user successfully", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "password123",
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
      expect(res.body.name).toBe("Test User");
      expect(res.body.email).toBe("test@example.com");
      expect(res.body.role).toBe("member");
    });

    it("returns 400 for duplicate email", async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "User One",
          email: "dup@example.com",
          password: "password123",
        });

      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "User Two",
          email: "dup@example.com",
          password: "password123",
        });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe("User already exist");
    });

    it("assigns admin role with valid invite token", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Admin User",
          email: "admin@example.com",
          password: "password123",
          adminInviteToken: "test-token",
        });

      expect(res.status).toBe(200);
      expect(res.body.role).toBe("admin");
    });

    it("assigns member role with invalid invite token", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Member User",
          email: "member@example.com",
          password: "password123",
          adminInviteToken: "wrong-token",
        });

      expect(res.status).toBe(200);
      expect(res.body.role).toBe("member");
    });
  });

  describe("POST /api/auth/login", () => {
    it("logs in with valid credentials", async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Login User",
          email: "login@example.com",
          password: "password123",
        });

      const res = await request(app)
        .post("/api/auth/login")
        .send({
          email: "login@example.com",
          password: "password123",
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
      expect(res.body.email).toBe("login@example.com");
    });

    it("returns 401 for invalid email", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({
          email: "nonexistent@example.com",
          password: "password123",
        });

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Invalid email or password");
    });

    it("returns 401 for invalid password", async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Wrong Password",
          email: "wrongpw@example.com",
          password: "password123",
        });

      const res = await request(app)
        .post("/api/auth/login")
        .send({
          email: "wrongpw@example.com",
          password: "wrongpassword",
        });

      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Invalid email or password");
    });
  });

  describe("GET /api/auth/profile", () => {
    it("returns user profile with valid token", async () => {
      const registerRes = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Profile User",
          email: "profile@example.com",
          password: "password123",
        });

      const token = registerRes.body.token;

      const res = await request(app)
        .get("/api/auth/profile")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.email).toBe("profile@example.com");
      expect(res.body.name).toBe("Profile User");
      expect(res.body).not.toHaveProperty("password");
    });

    it("returns 401 without token", async () => {
      const res = await request(app).get("/api/auth/profile");
      expect(res.status).toBe(401);
    });
  });

  describe("PUT /api/auth/profile", () => {
    it("updates the authenticated user profile", async () => {
      const registerRes = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Editable User",
          email: "editable@example.com",
          password: "password123",
        });

      const res = await request(app)
        .put("/api/auth/profile")
        .set("Authorization", `Bearer ${registerRes.body.token}`)
        .send({
          name: "Edited User",
          email: "edited@example.com",
          profileImageUrl: "http://example.com/profile.png",
        });

      expect(res.status).toBe(200);
      expect(res.body.name).toBe("Edited User");
      expect(res.body.email).toBe("edited@example.com");
      expect(res.body.profileImageUrl).toBe("http://example.com/profile.png");
      expect(res.body).toHaveProperty("token");
    });

    it("rejects duplicate profile emails", async () => {
      await request(app).post("/api/auth/register").send({
        name: "Existing User",
        email: "existing@example.com",
        password: "password123",
      });
      const registerRes = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Second User",
          email: "second@example.com",
          password: "password123",
        });

      const res = await request(app)
        .put("/api/auth/profile")
        .set("Authorization", `Bearer ${registerRes.body.token}`)
        .send({
          email: "existing@example.com",
        });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe("Email is already in use");
    });
  });
});

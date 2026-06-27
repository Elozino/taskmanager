import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";

import userModel from "@/models/user.model";
import { protect, adminOnly } from "@/middlewares/auth.middleware";

const createApp = () => {
  const app = express();
  app.use(express.json());

  app.get("/protected", protect, (_req, res) => {
    res.status(200).json({ message: "Access granted" });
  });

  app.get("/admin-only", protect, adminOnly, (_req, res) => {
    res.status(200).json({ message: "Admin access granted" });
  });

  return app;
};

const createTestUser = async (overrides = {}) => {
  return userModel.create({
    name: "Test User",
    email: `test-${Date.now()}@example.com`,
    password: "hashedpassword",
    role: "member",
    ...overrides,
  });
};

const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET!, { expiresIn: "1d" });
};

describe("Auth Middleware", () => {
  const app = createApp();

  describe("protect", () => {
    it("allows access with valid token", async () => {
      const user = await createTestUser({ email: "protect-valid@example.com" });
      const token = generateToken(user._id.toString());

      const res = await request(app)
        .get("/protected")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Access granted");
    });

    it("rejects request without token", async () => {
      const res = await request(app).get("/protected");
      expect(res.status).toBe(401);
      expect(res.body.message).toBe("Not authorized,no token");
    });

    it("rejects request with invalid token", async () => {
      const res = await request(app)
        .get("/protected")
        .set("Authorization", "Bearer invalidtoken123");

      expect(res.status).toBe(500);
    });

    it("rejects request with malformed authorization header", async () => {
      const res = await request(app)
        .get("/protected")
        .set("Authorization", "InvalidFormat");

      expect(res.status).toBe(401);
    });
  });

  describe("adminOnly", () => {
    it("allows admin users", async () => {
      const admin = await createTestUser({
        email: "admin-mw@example.com",
        role: "admin",
      });
      const token = generateToken(admin._id.toString());

      const res = await request(app)
        .get("/admin-only")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Admin access granted");
    });

    it("rejects non-admin users", async () => {
      const member = await createTestUser({ email: "member-mw@example.com" });
      const token = generateToken(member._id.toString());

      const res = await request(app)
        .get("/admin-only")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(403);
      expect(res.body.message).toBe("Access denied, admin only");
    });
  });
});

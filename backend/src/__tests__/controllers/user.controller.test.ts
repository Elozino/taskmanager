import { describe, it, expect } from "vitest";
import express, { Request, Response, NextFunction } from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";

import userModel from "@/models/user.model";
import taskModel from "@/models/task.model";
import {
  getAllUsers,
  getUserById,
  deleteUser,
  updateUserRole,
} from "@/controllers/user.controller";

const createApp = () => {
  const app = express();
  app.use(express.json());

  const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
      const user = await userModel.findById(decoded.id).select("-password");
      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }
      req.user = user;
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  };

  app.get("/api/users", authMiddleware, getAllUsers);
  app.get("/api/users/:id", authMiddleware, getUserById);
  app.patch("/api/users/:id/role", authMiddleware, updateUserRole);
  app.delete("/api/users/:id", authMiddleware, deleteUser);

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

describe("User Controller", () => {
  const app = createApp();

  describe("GET /api/users", () => {
    it("returns all member users with task counts", async () => {
      const user = await createTestUser({ email: "list-user@example.com" });
      const token = generateToken(user._id.toString());

      await taskModel.create({
        title: "User Task",
        description: "A task",
        assignedTo: [user._id],
        status: "Pending",
      });

      const res = await request(app)
        .get("/api/users")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
      expect(res.body[0]).toHaveProperty("pendingTasks");
      expect(res.body[0]).toHaveProperty("inProgressTasks");
      expect(res.body[0]).toHaveProperty("completedTasks");
    });
  });

  describe("GET /api/users/:id", () => {
    it("returns user by id", async () => {
      const user = await createTestUser({ email: "byid-user@example.com" });
      const token = generateToken(user._id.toString());

      const res = await request(app)
        .get(`/api/users/${user._id}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.user.email).toBe("byid-user@example.com");
      expect(res.body.user).not.toHaveProperty("password");
    });
  });

  describe("DELETE /api/users/:id", () => {
    it("deletes a user", async () => {
      const admin = await createTestUser({
        email: "admin-delete-user@example.com",
        role: "admin",
      });
      const token = generateToken(admin._id.toString());

      const userToDelete = await createTestUser({
        email: "to-delete@example.com",
      });

      const res = await request(app)
        .delete(`/api/users/${userToDelete._id}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("User deleted successfully");

      const deleted = await userModel.findById(userToDelete._id);
      expect(deleted).toBeNull();
    });
  });

  describe("PATCH /api/users/:id/role", () => {
    it("grants admin access to a user", async () => {
      const admin = await createTestUser({
        email: "admin-role-user@example.com",
        role: "admin",
      });
      const member = await createTestUser({
        email: "member-role-user@example.com",
      });
      const token = generateToken(admin._id.toString());

      const res = await request(app)
        .patch(`/api/users/${member._id}/role`)
        .set("Authorization", `Bearer ${token}`)
        .send({ role: "admin" });

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Admin access granted successfully");
      expect(res.body.user.role).toBe("admin");

      const updatedUser = await userModel.findById(member._id);
      expect(updatedUser?.role).toBe("admin");
    });

    it("rejects invalid roles", async () => {
      const admin = await createTestUser({
        email: "admin-invalid-role@example.com",
        role: "admin",
      });
      const member = await createTestUser({
        email: "member-invalid-role@example.com",
      });
      const token = generateToken(admin._id.toString());

      const res = await request(app)
        .patch(`/api/users/${member._id}/role`)
        .set("Authorization", `Bearer ${token}`)
        .send({ role: "owner" });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe("Invalid user role");
    });
  });
});

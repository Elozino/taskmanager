import { describe, it, expect, beforeEach } from "vitest";
import userModel from "@/models/user.model";

describe("User Model", () => {
  // The global test setup drops all collections (and their indexes) after
  // every test, so the unique email index has to be rebuilt before tests
  // that rely on it run.
  beforeEach(async () => {
    await userModel.syncIndexes();
  });

  it("requires name, email, and password", async () => {
    await expect(userModel.create({})).rejects.toThrow();
    await expect(
      userModel.create({ name: "No Email Or Password" })
    ).rejects.toThrow();
    await expect(
      userModel.create({
        name: "No Password",
        email: "no-password@example.com",
      })
    ).rejects.toThrow();
  });

  it("applies default values", async () => {
    const user = await userModel.create({
      name: "Default Role User",
      email: "default-role@example.com",
      password: "hashedpassword",
    });

    expect(user.role).toBe("member");
    expect(user.profileImageUrl).toBeNull();
    expect(user.createdAt).toBeInstanceOf(Date);
    expect(user.updatedAt).toBeInstanceOf(Date);
  });

  it("rejects an invalid role", async () => {
    await expect(
      userModel.create({
        name: "Bad Role",
        email: "bad-role@example.com",
        password: "hashedpassword",
        role: "owner",
      })
    ).rejects.toThrow();
  });

  it("accepts a valid admin role", async () => {
    const user = await userModel.create({
      name: "Admin User",
      email: "admin-role-model@example.com",
      password: "hashedpassword",
      role: "admin",
    });

    expect(user.role).toBe("admin");
  });

  it("rejects a duplicate email", async () => {
    await userModel.create({
      name: "First User",
      email: "duplicate@example.com",
      password: "hashedpassword",
    });

    await expect(
      userModel.create({
        name: "Second User",
        email: "duplicate@example.com",
        password: "hashedpassword",
      })
    ).rejects.toThrow();
  });
});

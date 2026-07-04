import { describe, it, expect } from "vitest";
import {
  STATUS_DATA,
  PRIORITY_DATA,
  SIDE_MENU_DATA,
  USER_SIDE_MENU_DATA,
} from "@/data/index";

describe("STATUS_DATA", () => {
  it("has correct status options", () => {
    expect(STATUS_DATA).toHaveLength(3);
    expect(STATUS_DATA.map((s) => s.label)).toEqual([
      "Pending",
      "In Progress",
      "Completed",
    ]);
  });

  it("has correct values matching labels", () => {
    STATUS_DATA.forEach((status) => {
      expect(status.value).toBe(status.label);
    });
  });
});

describe("PRIORITY_DATA", () => {
  it("has correct priority options", () => {
    expect(PRIORITY_DATA).toHaveLength(3);
    expect(PRIORITY_DATA.map((p) => p.label)).toEqual([
      "Low",
      "Medium",
      "High",
    ]);
  });

  it("has correct values matching labels", () => {
    PRIORITY_DATA.forEach((priority) => {
      expect(priority.value).toBe(priority.label);
    });
  });
});

describe("SIDE_MENU_DATA", () => {
  it("has 6 admin menu items", () => {
    expect(SIDE_MENU_DATA).toHaveLength(6);
  });

  it("includes Dashboard, Manage Tasks, Create Team Member, Logout", () => {
    const labels = SIDE_MENU_DATA.map((item) => item.label);
    expect(labels).toContain("Dashboard");
    expect(labels).toContain("Manage Tasks");
    expect(labels).toContain("Create Task");
    expect(labels).toContain("Team Member");
    expect(labels).toContain("Profile");
    expect(labels).toContain("Logout");
  });

  it("each item has required fields", () => {
    SIDE_MENU_DATA.forEach((item) => {
      expect(item).toHaveProperty("label");
      expect(item).toHaveProperty("value");
      expect(item).toHaveProperty("href");
      expect(item).toHaveProperty("icon");
      expect(typeof item.href).toBe("string");
    });
  });
});

describe("USER_SIDE_MENU_DATA", () => {
  it("has 4 user menu items", () => {
    expect(USER_SIDE_MENU_DATA).toHaveLength(4);
  });

  it("includes Dashboard, My Tasks, Logout", () => {
    const labels = USER_SIDE_MENU_DATA.map((item) => item.label);
    expect(labels).toContain("Dashboard");
    expect(labels).toContain("My Tasks");
    expect(labels).toContain("Profile");
    expect(labels).toContain("Logout");
  });

  it("each item has required fields", () => {
    USER_SIDE_MENU_DATA.forEach((item) => {
      expect(item).toHaveProperty("label");
      expect(item).toHaveProperty("value");
      expect(item).toHaveProperty("href");
      expect(item).toHaveProperty("icon");
    });
  });
});

import { describe, it, expect, beforeEach, vi } from "vitest";
import { setItem, getItem, removeItem } from "@/config/storage";

describe("localStorage wrapper", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("setItem stores a value", () => {
    setItem("token", "abc123");
    expect(localStorage.getItem("token")).toBe("abc123");
  });

  it("getItem retrieves a stored value", () => {
    localStorage.setItem("token", "xyz789");
    expect(getItem("token")).toBe("xyz789");
  });

  it("getItem returns null for missing key", () => {
    expect(getItem("nonexistent")).toBeNull();
  });

  it("removeItem deletes a stored value", () => {
    localStorage.setItem("token", "abc123");
    removeItem("token");
    expect(localStorage.getItem("token")).toBeNull();
  });

  it("setItem overwrites existing value", () => {
    setItem("token", "first");
    setItem("token", "second");
    expect(getItem("token")).toBe("second");
  });
});

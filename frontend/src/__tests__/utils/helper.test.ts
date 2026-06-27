import { describe, it, expect } from "vitest";
import { addThousandsSeparator } from "@/utils/helper";

describe("addThousandsSeparator", () => {
  it("formats numbers with commas", () => {
    expect(addThousandsSeparator(1000)).toBe("1,000");
    expect(addThousandsSeparator(1000000)).toBe("1,000,000");
    expect(addThousandsSeparator(123456789)).toBe("123,456,789");
  });

  it("preserves decimal part", () => {
    expect(addThousandsSeparator(1234.56)).toBe("1,234.56");
    expect(addThousandsSeparator(100000.99)).toBe("100,000.99");
  });

  it("returns empty string for null", () => {
    expect(addThousandsSeparator(null as unknown as number)).toBe("");
  });

  it("returns empty string for undefined", () => {
    expect(addThousandsSeparator(undefined as unknown as number)).toBe("");
  });

  it("returns empty string for NaN", () => {
    expect(addThousandsSeparator(NaN)).toBe("");
  });

  it("handles zero", () => {
    expect(addThousandsSeparator(0)).toBe("0");
  });

  it("handles small numbers without commas", () => {
    expect(addThousandsSeparator(999)).toBe("999");
    expect(addThousandsSeparator(1)).toBe("1");
  });

  it("handles negative numbers", () => {
    expect(addThousandsSeparator(-1000)).toBe("-1,000");
    expect(addThousandsSeparator(-1234567)).toBe("-1,234,567");
  });
});

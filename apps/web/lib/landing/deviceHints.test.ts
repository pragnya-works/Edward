import { describe, expect, it } from "vitest";
import { isConstrained } from "./deviceHints";

describe("isConstrained", () => {
  it("treats devices without hints as capable", () => {
    expect(isConstrained({})).toBe(false);
    expect(isConstrained({ effectiveType: "4g", deviceMemory: 8 })).toBe(false);
  });

  it("flags slow connections, low memory and data saving", () => {
    expect(isConstrained({ effectiveType: "3g" })).toBe(true);
    expect(isConstrained({ deviceMemory: 2 })).toBe(true);
    expect(isConstrained({ saveData: true })).toBe(true);
  });
});

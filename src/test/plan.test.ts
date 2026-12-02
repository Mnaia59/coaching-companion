import { describe, expect, it } from "vitest";
import { canAddClient } from "../lib/plan";
describe("canAddClient", () => {
  it("free plan allows up to 3 clients", () => {
    expect(canAddClient("free", 2)).toBe(true);
    expect(canAddClient("free", 3)).toBe(false);
  });
  it("pro plan is unlimited", () => {
    expect(canAddClient("pro", 500)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { greet } from "./greet.js";

describe("greet", () => {
  it("returns a friendly string", () => {
    expect(greet("World")).toBe("Hello, World!");
  });
});

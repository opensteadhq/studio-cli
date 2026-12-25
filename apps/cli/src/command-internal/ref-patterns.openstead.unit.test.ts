import { describe, expect, it } from "vitest";
import { BRANCH_PROJECT_REF_PATTERN } from "./ref-patterns.ts";
describe("Openstead project references", () => {
  it("accepts Openstead hexadecimal references and upstream letter references", () => {
    expect(BRANCH_PROJECT_REF_PATTERN.test("ed8e9bc6f07a67cc376c")).toBe(true);
    expect(BRANCH_PROJECT_REF_PATTERN.test("abcdefghijklmnopqrst")).toBe(true);
  });
  it("rejects malformed references and arbitrary mixed branch names", () => {
    for (const ref of [
      "short",
      "ed8e9bc6f07a67cc376c/path",
      "ED8E9BC6F07A67CC376C",
      "zzzzzzzzzzzzzzzzzzz1",
    ])
      expect(BRANCH_PROJECT_REF_PATTERN.test(ref)).toBe(false);
  });
});

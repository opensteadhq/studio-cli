import { Effect } from "effect";
import { describe, it, expect } from "vitest";
import { ACCESS_TOKEN_PATTERN, validateAccessToken } from "./access-token.ts";
describe("Openstead token compatibility", () => {
  it("accepts exact Openstead CLI/PAT token formats and preserves upstream compatibility", async () => {
    for (const token of [
      "openstead_cli_" + "a".repeat(43),
      "openstead_pat_" + "Z_-".repeat(14) + "a",
      "sbp_" + "0".repeat(40),
    ]) {
      expect(ACCESS_TOKEN_PATTERN.test(token)).toBe(true);
      expect(await Effect.runPromise(validateAccessToken(token))).toBe(token);
    }
  });
  it("rejects malformed and truncated tokens before any API call", async () => {
    for (const token of [
      "openstead_cli_short",
      "openstead_pat_" + "a".repeat(44),
      "openstead_cli_" + "a".repeat(42) + "!",
    ]) {
      expect(ACCESS_TOKEN_PATTERN.test(token)).toBe(false);
      await expect(Effect.runPromise(validateAccessToken(token))).rejects.toThrow(
        "Invalid access token format",
      );
    }
  });
});

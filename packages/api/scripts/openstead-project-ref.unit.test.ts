import { describe, expect, it } from "vitest";
import { adaptOpensteadProjectRefs } from "./generate.ts";
describe("Openstead API project references", () => {
  it("adapts project path refs without widening unrelated string validation", () => {
    const input = {
      parameters: [
        { name: "ref", in: "path", schema: { type: "string", pattern: "^[a-z]+$" } },
        { name: "slug", in: "path", schema: { type: "string", pattern: "^[a-z]+$" } },
      ],
    };
    const output = adaptOpensteadProjectRefs(input) as typeof input;
    expect(new RegExp(output.parameters[0]!.schema.pattern).test("ed8e9bc6f07a67cc376c")).toBe(
      true,
    );
    expect(output.parameters[1]!.schema.pattern).toBe("^[a-z]+$");
    expect(input.parameters[0]!.schema.pattern).toBe("^[a-z]+$");
    expect(adaptOpensteadProjectRefs(output)).toEqual(output);
  });
});

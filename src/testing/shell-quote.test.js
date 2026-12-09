import { parse, quote } from "shell-quote";

describe("shell-quote security", () => {
  it.each(["\n", "\r", "\u2028", "\u2029"])(
    "rejects line terminator %j in object tokens",
    (separator) => {
      expect(() => quote([{ op: `;${separator}id` }])).toThrow(TypeError);
      expect(() => quote([{ op: "glob", pattern: `*${separator}id` }])).toThrow(
        TypeError,
      );
      expect(() => quote([{ comment: `safe${separator}id` }])).toThrow(
        TypeError,
      );
      expect(() => quote([{ comment: "safe" }, `x${separator}id`])).toThrow(
        TypeError,
      );
    },
  );

  it("rejects an injected operator returned by an environment function", () => {
    const tokens = parse("echo $X", () => ({ op: ";\nid" }));

    expect(() => quote(tokens)).toThrow(TypeError);
  });

  it("preserves quoting arguments and parsing development commands", () => {
    expect(quote(["hello world", "plain"])).toBe("'hello world' plain");
    expect(parse("yarn run docs")).toEqual(["yarn", "run", "docs"]);
    expect(parse("yarn run cypress:test")).toEqual([
      "yarn",
      "run",
      "cypress:test",
    ]);
  });
});

import { cleanParams, cn, isEmpty } from "./utils";

describe("cn", () => {
  it("should merge class names correctly", () => {
    const result = cn("px-2", "py-1");
    expect(result).toContain("px-2");
    expect(result).toContain("py-1");
  });

  it("should handle conflicting tailwind classes", () => {
    const result = cn("px-2 px-4");
    expect(result).toContain("px-4");
  });

  it("should handle conditional classes", () => {
    const isActive = true;
    const result = cn("px-2", isActive && "bg-blue-500");
    expect(result).toContain("px-2");
    expect(result).toContain("bg-blue-500");
  });
});

describe("isEmpty", () => {
  it("should return true for null", () => {
    expect(isEmpty(null)).toBe(true);
  });

  it("should return true for undefined", () => {
    expect(isEmpty(undefined)).toBe(true);
  });

  it("should return true for empty string", () => {
    expect(isEmpty("")).toBe(true);
  });

  it("should return false for non-empty string", () => {
    expect(isEmpty("hello")).toBe(false);
  });

  it("should return true for empty array", () => {
    expect(isEmpty([])).toBe(true);
  });

  it("should return false for non-empty array", () => {
    expect(isEmpty([1, 2, 3])).toBe(false);
  });

  it("should return true for empty object", () => {
    expect(isEmpty({})).toBe(true);
  });

  it("should return false for non-empty object", () => {
    expect(isEmpty({ key: "value" })).toBe(false);
  });

  it("should return true for empty Map", () => {
    expect(isEmpty(new Map())).toBe(true);
  });

  it("should return false for non-empty Map", () => {
    const map = new Map();
    map.set("key", "value");
    expect(isEmpty(map)).toBe(false);
  });

  it("should return true for empty Set", () => {
    expect(isEmpty(new Set())).toBe(true);
  });

  it("should return false for non-empty Set", () => {
    expect(isEmpty(new Set([1, 2, 3]))).toBe(false);
  });

  it("should return false for number (non-zero)", () => {
    expect(isEmpty(42)).toBe(false);
  });

  it("should return false for number (zero)", () => {
    expect(isEmpty(0)).toBe(false);
  });

  it("should return false for boolean true", () => {
    expect(isEmpty(true)).toBe(false);
  });

  it("should return false for boolean false", () => {
    expect(isEmpty(false)).toBe(false);
  });
});

describe("cleanParams", () => {
  it("should remove null and undefined values", () => {
    const params = { a: 1, b: null, c: undefined, d: "test" };
    const result = cleanParams(params);
    expect(result).toEqual({ a: 1, d: "test" });
  });

  it("should remove empty strings", () => {
    const params = { a: "hello", b: "", c: "world" };
    const result = cleanParams(params);
    expect(result).toEqual({ a: "hello", c: "world" });
  });

  it("should remove zero when removeZero option is true", () => {
    const params = { a: 1, b: 0, c: 3 };
    const result = cleanParams(params, { removeZero: true });
    expect(result).toEqual({ a: 1, c: 3 });
  });

  it("should keep zero when removeZero option is false or not provided", () => {
    const params = { a: 1, b: 0, c: 3 };
    const result = cleanParams(params);
    expect(result).toEqual({ a: 1, b: 0, c: 3 });
  });

  it("should handle empty object", () => {
    const params = {};
    const result = cleanParams(params);
    expect(result).toEqual({});
  });

  it("should handle whitespace-only strings", () => {
    const params = { a: "hello", b: "   ", c: "world" };
    const result = cleanParams(params);
    expect(result).toEqual({ a: "hello", c: "world" });
  });

  it("should preserve false, 0, empty array, and empty object when not removing zeros", () => {
    const params = {
      a: false,
      b: 0,
      c: [],
      d: {},
    };
    const result = cleanParams(params);
    expect(result).toEqual({ a: false, b: 0, c: [], d: {} });
  });
});

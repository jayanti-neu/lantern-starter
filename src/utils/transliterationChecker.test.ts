import { describe, it, expect } from "vitest";
import {
  checkTransliteration,
  getCanonicalAnswer,
} from "./transliterationChecker";

describe("checkTransliteration", () => {
  it("returns true for an exact match", () => {
    expect(checkTransliteration("sha-LOM", ["sha-LOM"])).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(checkTransliteration("SHA-LOM", ["sha-LOM"])).toBe(true);
    expect(checkTransliteration("shalom", ["sha-LOM"])).toBe(true);
  });

  it("ignores hyphens in input", () => {
    expect(checkTransliteration("shalom", ["sha-LOM"])).toBe(true);
  });

  it("ignores hyphens in accepted answers", () => {
    expect(checkTransliteration("sha-lom", ["shalom"])).toBe(true);
  });

  it("trims whitespace from input", () => {
    expect(checkTransliteration("  sha-LOM  ", ["sha-LOM"])).toBe(true);
  });

  it("returns true when input matches any accepted answer", () => {
    expect(
      checkTransliteration("loyal love", [
        "steadfast love",
        "loyal love",
        "lovingkindness",
      ]),
    ).toBe(true);
  });

  it("returns false when input matches none of the accepted answers", () => {
    expect(checkTransliteration("shalome", ["sha-LOM", "shalom"])).toBe(false);
  });

  it("returns false for empty input", () => {
    expect(checkTransliteration("", ["sha-LOM"])).toBe(false);
  });

  it("returns false when accepted answers array is empty", () => {
    expect(checkTransliteration("sha-LOM", [])).toBe(false);
  });
});

describe("getCanonicalAnswer", () => {
  it("returns the first accepted answer", () => {
    expect(getCanonicalAnswer(["sha-LOM", "shalom"])).toBe("sha-LOM");
  });

  it("returns empty string when array is empty", () => {
    expect(getCanonicalAnswer([])).toBe("");
  });
});

import { describe, it, expect } from "vitest";
import { getHintsForWord, hebrewLetterHintMap } from "./hebrewLetterHintMap";

describe("hebrewLetterHintMap", () => {
  it("contains entries for all 22 base Hebrew letters", () => {
    const baseLetters = [
      "א",
      "ב",
      "ג",
      "ד",
      "ה",
      "ו",
      "ז",
      "ח",
      "ט",
      "י",
      "כ",
      "ל",
      "מ",
      "נ",
      "ס",
      "ע",
      "פ",
      "צ",
      "ק",
      "ר",
      "ת",
    ];
    baseLetters.forEach((letter) => {
      expect(hebrewLetterHintMap[letter]).toBeDefined();
    });
  });

  it("contains entries for final form letters", () => {
    const finalForms = ["ך", "ם", "ן", "ף", "ץ"];
    finalForms.forEach((letter) => {
      expect(hebrewLetterHintMap[letter]).toBeDefined();
    });
  });
});

describe("getHintsForWord", () => {
  it("returns hints for each unique letter in the word", () => {
    const hints = getHintsForWord("שָׁלוֹם");
    const letters = hints.map((h) => h.letter);
    expect(letters).toContain("ל");
    expect(letters).toContain("ם");
  });

  it("strips nikud before processing", () => {
    // שָׁלוֹם with nikud should give same letters as שלום without
    const withNikud = getHintsForWord("שָׁלוֹם");
    const withoutNikud = getHintsForWord("שלום");
    expect(withNikud.map((h) => h.letter)).toEqual(
      withoutNikud.map((h) => h.letter),
    );
  });

  it("does not repeat the same letter twice", () => {
    // אֱמֶת has א once — should not appear twice
    const hints = getHintsForWord("אֱמֶת");
    const letters = hints.map((h) => h.letter);
    const unique = new Set(letters);
    expect(letters.length).toBe(unique.size);
  });

  it("returns an empty array for an empty string", () => {
    expect(getHintsForWord("")).toEqual([]);
  });

  it("returns each hint with a letter and sound property", () => {
    const hints = getHintsForWord("שָׁלוֹם");
    hints.forEach((hint) => {
      expect(hint).toHaveProperty("letter");
      expect(hint).toHaveProperty("sound");
      expect(typeof hint.letter).toBe("string");
      expect(typeof hint.sound).toBe("string");
    });
  });
});

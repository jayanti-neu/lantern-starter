/**
 * Maps Hebrew letters to their transliteration sound(s).
 * Used in the write exercise to show learners a letter reference
 * while they type the transliteration of a Hebrew word.
 *
 * Some letters have two sounds depending on context (e.g. ב = b or v).
 * Both are shown so the learner is not misled.
 */
export const hebrewLetterHintMap: Record<string, string> = {
  א: "silent / a",
  ב: "b / v",
  ג: "g",
  ד: "d",
  ה: "h",
  ו: "v / o / u",
  ז: "z",
  ח: "kh",
  ט: "t",
  י: "y / ee",
  כ: "k / kh",
  ך: "kh (final)",
  ל: "l",
  מ: "m",
  ם: "m (final)",
  נ: "n",
  ן: "n (final)",
  ס: "s",
  ע: "silent / a",
  פ: "p / f",
  ף: "f (final)",
  צ: "ts",
  ץ: "ts (final)",
  ק: "k",
  ר: "r",
  שׁ: "sh",
  שׂ: "s",
  ת: "t",
};

/**
 * Given a Hebrew word string, returns an array of hint objects
 * for each unique letter found in the word — filtering out
 * vowel marks (nikud) and punctuation.
 *
 * @example
 * getHintsForWord('שָׁלוֹם')
 * // [{ letter: 'שׁ', sound: 'sh' }, { letter: 'ל', sound: 'l' }, ...]
 */
export function getHintsForWord(
  hebrew: string,
): { letter: string; sound: string }[] {
  // Strip nikud (Unicode range for Hebrew points: U+05B0–U+05C7)
  const stripped = hebrew.replace(/[\u05B0-\u05C7]/g, "");

  const seen = new Set<string>();
  const hints: { letter: string; sound: string }[] = [];

  for (const char of stripped) {
    if (!seen.has(char) && hebrewLetterHintMap[char]) {
      seen.add(char);
      hints.push({ letter: char, sound: hebrewLetterHintMap[char] });
    }
  }

  return hints;
}

/**
 * Checks whether a learner's typed answer matches any of the accepted answers
 * for a transliteration write exercise.
 *
 * Matching is:
 * - Case-insensitive
 * - Trims leading/trailing whitespace
 * - Ignores hyphens (so "sha-LOM" matches "shalom" and vice versa)
 *
 * @example
 * checkTransliteration('sha-LOM', ['sha-LOM', 'shalom']) // true
 * checkTransliteration('SHALOME', ['sha-LOM', 'shalom']) // false
 */
export function checkTransliteration(
  input: string,
  acceptedAnswers: string[],
): boolean {
  const normalize = (s: string) => s.trim().toLowerCase().replace(/-/g, "");

  const normalizedInput = normalize(input);
  return acceptedAnswers.some((ans) => normalize(ans) === normalizedInput);
}

/**
 * Returns the first accepted answer as the canonical display answer,
 * used when showing the correct answer after an incorrect attempt.
 */
export function getCanonicalAnswer(acceptedAnswers: string[]): string {
  return acceptedAnswers[0] ?? "";
}

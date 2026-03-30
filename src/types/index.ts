// ============================================================
// LANTERN — TYPE DEFINITIONS
// These interfaces describe every data shape in the app.
// All content in src/data/ conforms to these types.
// ============================================================

// ------------------------------------------------------------
// SHARED
// ------------------------------------------------------------

export interface Syllable {
  text: string; // e.g. "ash"
  stressed: boolean; // true for the stressed syllable
}

// ------------------------------------------------------------
// CURRICULUM
// The ordered list of all lessons and psalms the learner follows
// ------------------------------------------------------------

export type CurriculumItemType = "vocab" | "grammar" | "psalm";

export interface CurriculumItem {
  id: string;
  type: CurriculumItemType;
  title: string;
  stage: number;
  targetPsalm: number;
  order: number;
  published: boolean;
}

// ------------------------------------------------------------
// VOCAB LESSON
// ------------------------------------------------------------

export interface VocabWord {
  hebrew: string;
  transliteration: string;
  meaning: string;
  note: string;
  syllables: Syllable[];
}

// --- Quiz question types ---

export interface VocabQuizIdentify {
  type: "vocab-identify";
  direction: "hebrew-to-english" | "english-to-hebrew";
  hebrew: string;
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface VocabQuizContext {
  type: "vocab-context";
  psalmNumber: number;
  verseNumber: number;
  hebrew: string;
  english: string;
  highlightWord: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface VocabQuizSpecial {
  type: "vocab-special";
  question: string;
  context: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface VocabQuizFreetext {
  type: "vocab-freetext";
  direction: "hebrew-to-english" | "english-to-hebrew";
  hebrew: string;
  question: string;
  acceptedAnswers: string[];
  hint?: string;
  explanation: string;
}

export interface VocabQuizPattern {
  type: "vocab-pattern";
  rootForm: string;
  derivedForm: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface VocabQuizContrast {
  type: "vocab-contrast";
  wordA: string;
  wordB: string;
  meaningA: string;
  meaningB: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type VocabQuizQuestion =
  | VocabQuizIdentify
  | VocabQuizContext
  | VocabQuizSpecial
  | VocabQuizFreetext
  | VocabQuizPattern
  | VocabQuizContrast;

export interface VocabLesson {
  id: string;
  type: "vocab";
  title: string;
  description: string;
  stage: number;
  targetPsalm: number;
  order: number;
  published: boolean;
  words: VocabWord[];
  quiz: VocabQuizQuestion[];
}

// ------------------------------------------------------------
// GRAMMAR LESSON
// ------------------------------------------------------------

export interface GrammarConcept {
  plainEnglishName: string;
  technicalName: string;
  conceptTag: string;
  explanation: string;
  reinforcedIn: number[];
}

export interface UnknownWord {
  hebrew: string;
  transliteration: string;
  meaning: string;
}

export interface GrammarExample {
  psalmNumber: number;
  verseNumber: number;
  hebrew: string;
  english: string;
  highlightWord: string;
  unknownWords: UnknownWord[];
  teachingNote: string;
}

// --- Quiz question types ---

export interface GrammarQuizIdentify {
  type: "grammar-identify";
  hebrew: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface GrammarQuizContext {
  type: "grammar-context";
  hebrew: string;
  highlightWord: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface GrammarSpotOption {
  hebrew: string;
  transliteration: string;
  meaning: string;
}

export interface GrammarQuizSpot {
  type: "grammar-spot";
  question: string;
  hint: string;
  options: GrammarSpotOption[];
  correct: number;
}

export interface GrammarQuizComplete {
  type: "grammar-complete";
  root: string;
  rootMeaning: string;
  question: string;
  description: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type GrammarQuizQuestion =
  | GrammarQuizIdentify
  | GrammarQuizContext
  | GrammarQuizSpot
  | GrammarQuizComplete;

export interface GrammarLesson {
  id: string;
  type: "grammar";
  title: string;
  description: string;
  stage: number;
  targetPsalm: number;
  order: number;
  published: boolean;
  concept: GrammarConcept;
  examples: GrammarExample[];
  quiz: GrammarQuizQuestion[];
}

// ------------------------------------------------------------
// PSALM READER
// ------------------------------------------------------------

export interface RootFamilyWord {
  hebrew: string;
  transliteration: string;
  meaning: string;
}

export interface Commentary {
  source: "Rashi" | "MetzudatDavid";
  text: string;
}

export interface PsalmWord {
  hebrew: string;
  transliteration: string;
  meaning: string;
  syllables: Syllable[];
  root: string;
  rootMeaning: string;
  rootFamily: RootFamilyWord[];
  grammarNote: string | null;
  conceptTag?: string | null;
  commentary?: Commentary[];
}

export interface PsalmVerse {
  verseNumber: number;
  hebrew: string;
  english: string;
  words: PsalmWord[];
}

export interface Psalm {
  id: string;
  type: "psalm";
  psalmNumber: number;
  title: string;
  stage: number;
  order: number;
  published: boolean;
  description: string;
  note: string;
  verses: PsalmVerse[];
}

// ------------------------------------------------------------
// CONCEPT REGISTRY
// ------------------------------------------------------------

export interface ConceptRegistryEntry {
  lessonId: string;
  plainEnglishName: string;
  stage: number;
  technicalName: string;
  briefReminder: string;
}

export type ConceptRegistry = Record<string, ConceptRegistryEntry>;

// ------------------------------------------------------------
// USER PROGRESS
// ------------------------------------------------------------

export interface WrongAnswer {
  question: string;
  userAnswer: string;
  correctAnswer: string;
}

export interface UserProgress {
  userId: string;
  completedLessons: string[];
  psalmProgress: Record<
    string,
    {
      started: boolean;
      completedVerses: number[];
      completed: boolean;
    }
  >;
  quizScores: Record<
    string,
    {
      score: number;
      total: number;
      wrongAnswers: WrongAnswer[];
    }
  >;
  streak: number;
  lastActiveDate: string;
}

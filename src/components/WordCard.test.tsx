import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import WordCard from "./WordCard";

const mockWord = {
  hebrew: "אַשְׁרֵי",
  transliteration: "ash-RAY",
  meaning: "happy, blessed",
  note: "Not happiness as a feeling — more like the condition of being on the right path.",
  syllables: [
    { text: "ash", stressed: false },
    { text: "RAY", stressed: true },
  ],
};

const mockWordNoNote = {
  hebrew: "אַשְׁרֵי",
  transliteration: "ash-RAY",
  meaning: "happy, blessed",
  syllables: [
    { text: "ash", stressed: false },
    { text: "RAY", stressed: true },
  ],
};

describe("WordCard", () => {
  describe("Hebrew text", () => {
    it("renders the Hebrew text", () => {
      render(<WordCard word={mockWord} />);
      expect(screen.getByText("אַשְׁרֵי")).toBeInTheDocument();
    });

    it('has lang="he" on the Hebrew element', () => {
      render(<WordCard word={mockWord} />);
      const hebrewEl = screen.getByText("אַשְׁרֵי");
      expect(hebrewEl).toHaveAttribute("lang", "he");
    });

    it('has dir="rtl" on the Hebrew element', () => {
      render(<WordCard word={mockWord} />);
      const hebrewEl = screen.getByText("אַשְׁרֵי");
      expect(hebrewEl).toHaveAttribute("dir", "rtl");
    });
  });

  describe("Syllable tiles", () => {
    it("renders the correct number of syllable tiles", () => {
      render(<WordCard word={mockWord} />);
      expect(screen.getByText("ash")).toBeInTheDocument();
      expect(screen.getByText("RAY")).toBeInTheDocument();
    });

    it("applies the stressed class to the stressed syllable", () => {
      render(<WordCard word={mockWord} />);
      const stressedTile = screen.getByText("RAY");
      expect(stressedTile).toHaveClass("syllable-tile-stressed");
    });

    it("does not apply the stressed class to an unstressed syllable", () => {
      render(<WordCard word={mockWord} />);
      const unstressedTile = screen.getByText("ash");
      expect(unstressedTile).not.toHaveClass("syllable-tile-stressed");
    });
  });

  describe("Word details", () => {
    it("renders the transliteration", () => {
      render(<WordCard word={mockWord} />);
      expect(screen.getByText("ash-RAY")).toBeInTheDocument();
    });

    it("renders the meaning", () => {
      render(<WordCard word={mockWord} />);
      expect(screen.getByText("happy, blessed")).toBeInTheDocument();
    });

    it("renders the note when present", () => {
      render(<WordCard word={mockWord} />);
      expect(screen.getByText(mockWord.note)).toBeInTheDocument();
    });

    it("does not render a note when absent", () => {
      render(<WordCard word={mockWordNoNote} />);
      expect(
        screen.queryByText("Not happiness as a feeling"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Structure", () => {
    it("renders an <article> as the root element", () => {
      const { container } = render(<WordCard word={mockWord} />);
      expect(container.firstChild?.nodeName).toBe("ARTICLE");
    });
  });
});

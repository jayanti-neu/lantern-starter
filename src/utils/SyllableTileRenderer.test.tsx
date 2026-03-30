import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SyllableTileRenderer from "./SyllableTileRenderer";

const syllables = [
  { text: "ash", stressed: false },
  { text: "RAY", stressed: true },
];

const threeSyllables = [
  { text: "a", stressed: false },
  { text: "do", stressed: false },
  { text: "NAI", stressed: true },
];

describe("SyllableTileRenderer", () => {
  it("renders all syllable tiles", () => {
    render(<SyllableTileRenderer syllables={syllables} />);
    expect(screen.getByText("ash")).toBeInTheDocument();
    expect(screen.getByText("RAY")).toBeInTheDocument();
  });

  it("renders the correct number of tiles", () => {
    render(<SyllableTileRenderer syllables={threeSyllables} />);
    const tiles = screen.getAllByRole("listitem");
    expect(tiles).toHaveLength(3);
  });

  it("applies syllable-tile-stressed to the stressed syllable", () => {
    render(<SyllableTileRenderer syllables={syllables} />);
    expect(screen.getByText("RAY")).toHaveClass("syllable-tile-stressed");
  });

  it("does not apply syllable-tile-stressed to unstressed syllables", () => {
    render(<SyllableTileRenderer syllables={syllables} />);
    expect(screen.getByText("ash")).not.toHaveClass("syllable-tile-stressed");
  });

  it("applies syllable-tile to all tiles", () => {
    render(<SyllableTileRenderer syllables={syllables} />);
    const tiles = screen.getAllByRole("listitem");
    tiles.forEach((tile) => expect(tile).toHaveClass("syllable-tile"));
  });

  it("renders the container with syllable-row class", () => {
    render(<SyllableTileRenderer syllables={syllables} />);
    expect(screen.getByRole("list")).toHaveClass("syllable-row");
  });

  it("handles a single syllable", () => {
    render(
      <SyllableTileRenderer syllables={[{ text: "shir", stressed: true }]} />,
    );
    expect(screen.getByText("shir")).toHaveClass("syllable-tile-stressed");
  });
});

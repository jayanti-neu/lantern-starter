interface Syllable {
  text: string;
  stressed: boolean;
}

interface SyllableTileRendererProps {
  syllables: Syllable[];
}

/**
 * Renders a row of syllable tiles from a word's syllable array.
 * Stressed syllables are visually distinct.
 * The row is rendered RTL so syllables appear in correct Hebrew reading order.
 *
 * @example
 * <SyllableTileRenderer syllables={[{ text: 'ash', stressed: false }, { text: 'RAY', stressed: true }]} />
 */
export default function SyllableTileRenderer({
  syllables,
}: SyllableTileRendererProps) {
  return (
    <div className="syllable-row" role="list" aria-label="Syllable breakdown">
      {syllables.map((syllable, i) => (
        <span
          key={i}
          role="listitem"
          className={`syllable-tile${syllable.stressed ? " syllable-tile-stressed" : ""}`}
        >
          {syllable.text}
        </span>
      ))}
    </div>
  );
}

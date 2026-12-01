/** Snow is nearly the colour of the page, so the palette stays icy and pale. */
export const SNOW_COLORS = [
  "#e8f4fd",
  "#d8ebfa",
  "#c9e2f6",
  "#f0f9ff",
] as const;

const VIEWBOX_WIDTH = 90;
const VIEWBOX_HEIGHT = 34;

/** A lumpy pile with a flat base, so it sits on the letter rather than floats. */
const SNOW_PATH =
  "M5 34 C3 24 10 17 20 18 C28 8 44 7 52 15 " +
  "C66 13 82 20 86 29 C87 31 85 34 82 34 Z";

/** A lighter crest, so the pile reads as rounded instead of a flat blob. */
const CREST_PATH =
  "M14 25 C20 17 30 14 37 19 C43 13 54 13 59 20 " +
  "C66 18 74 21 78 26 C66 28 48 29 32 29 C23 29 17 28 14 25 Z";

interface SnowCapProps {
  readonly height: number;
  readonly color: string;
}

export function SnowCap({ height, color }: SnowCapProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      width={(height * VIEWBOX_WIDTH) / VIEWBOX_HEIGHT}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <path d={SNOW_PATH} fill={color} />
      <path d={CREST_PATH} fill="#ffffff" opacity="0.4" />
      {/* The underside catches a little blue, separating snow from the page. */}
      <path
        d="M8 31 C28 34 60 34 83 30"
        fill="none"
        stroke="#9fc4e3"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

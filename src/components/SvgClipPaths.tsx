export function SvgClipPaths() {
  return (
    <svg
      width="0"
      height="0"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      aria-hidden="true"
    >
      <defs>
        {/* Signature architectural top-left diagonal cut with rounded corners */}
        <clipPath id="chamfer-tl" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.25 0
              L 0.96 0
              Q 1 0 1 0.045
              L 1 0.955
              Q 1 1 0.96 1
              L 0.04 1
              Q 0 1 0 0.955
              L 0 0.35
              Q 0 0.305 0.025 0.27
              L 0.20 0.03
              Q 0.22 0 0.25 0
              Z
            "
          />
        </clipPath>

        {/* Room card top-left diagonal cut */}
        <clipPath id="chamfer-card" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.22 0
              L 0.95 0
              Q 1 0 1 0.05
              L 1 0.95
              Q 1 1 0.95 1
              L 0.05 1
              Q 0 1 0 0.95
              L 0 0.31
              Q 0 0.265 0.025 0.23
              L 0.17 0.03
              Q 0.192 0 0.22 0
              Z
            "
          />
        </clipPath>

        {/* Explore Trelleborg right-side diagonal cut */}
        <clipPath id="chamfer-tr" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0 0
              L 0.97 0
              Q 1 0 0.99 0.06
              L 0.86 0.94
              Q 0.85 1 0.81 1
              L 0 1
              Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}


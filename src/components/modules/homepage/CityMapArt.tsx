/**
 * Static vector base of the CityFix city map, traced from the design file.
 * Coordinates are the design's own map space (800.67 × 440.36) so the map
 * scales without distorting the districts, parks and streets.
 */
export default function CityMapArt() {
  return (
    <svg
      viewBox="0 0 800.67 440.36"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 size-full font-sans"
    >
      <rect width="800.67" height="440.36" fill="#f4f7f9" />

      {/* Parks and green pockets */}
      <path
        d="M478.4 60.05L622.52 60.05C626.94 60.05 630.52 63.63 630.52 68.06L630.52 172.14C630.52 176.56 626.94 180.15 622.52 180.15L478.4 180.15C473.98 180.15 470.39 176.56 470.39 172.14L470.39 68.06C470.39 63.63 473.98 60.05 478.4 60.05Z"
        fill="#e0f5f3"
      />
      <path
        d="M118.1 250.2L242.2 250.2C246.62 250.2 250.21 253.79 250.21 258.21L250.21 352.29C250.21 356.71 246.62 360.29 242.2 360.29L118.1 360.29C113.68 360.29 110.09 356.71 110.09 352.29L110.09 258.21C110.09 253.79 113.68 250.2 118.1 250.2Z"
        fill="#e0f5f3"
      />

      {/* River band along the south edge */}
      <path
        d="M0 370.3C146.79 343.61 293.58 345.28 440.37 375.31C587.15 405.33 707.25 396.99 800.66 350.29L800.66 410.34C653.88 423.68 513.76 420.34 380.32 400.33C246.87 380.31 120.1 385.31 0 415.34Z"
        fill="#e7f2ff"
      />

      {/* Streets: east–west */}
      <path
        d="M0 110.09H800.67"
        stroke="#dee3ea"
        strokeWidth="10.01"
        fill="none"
      />
      <path
        d="M0 220.18H800.67"
        stroke="#ffffff"
        strokeWidth="14.01"
        fill="none"
      />
      <path d="M0 220.18H800.67" stroke="#dee3ea" strokeWidth="2" fill="none" />
      <path
        d="M0 315.26H800.67"
        stroke="#dee3ea"
        strokeWidth="8.01"
        fill="none"
      />

      {/* Streets: north–south */}
      <path
        d="M180.15 0V440.36"
        stroke="#dee3ea"
        strokeWidth="10.01"
        fill="none"
      />
      <path
        d="M390.33 0V440.36"
        stroke="#ffffff"
        strokeWidth="14.01"
        fill="none"
      />
      <path d="M390.33 0V440.36" stroke="#dee3ea" strokeWidth="2" fill="none" />
      <path
        d="M620.52 0V440.36"
        stroke="#dee3ea"
        strokeWidth="10.01"
        fill="none"
      />

      {/* District labels stay hidden on phones, where they'd render unreadably small */}
      <g className="hidden sm:block" fontWeight={600}>
        <text x="60.05" y="94.7" fontSize="12" fill="#72787e">
          NORTHGATE DISTRICT
        </text>
        <text x="415.34" y="94.7" fontSize="12" fill="#72787e">
          CIVIC CENTER
        </text>
        <text x="495.41" y="124.7" fontSize="11" fill="#006a64">
          Central Park
        </text>
        <text x="645.53" y="204.8" fontSize="12" fill="#72787e">
          EASTSIDE
        </text>
      </g>
    </svg>
  );
}

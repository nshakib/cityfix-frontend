type SceneVariant = "pothole" | "streetlight" | "water" | "drain";

/**
 * Flat illustration for a report card photo slot (284 × 159.8 in the design).
 * The design frames carry photo descriptions but no imagery, so each scene
 * draws the described issue with the page palette.
 */
export default function RecentReportArt({
  variant,
}: {
  variant: SceneVariant;
}) {
  return (
    <svg
      viewBox="0 0 284 160"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    >
      {variant === "pothole" && (
        <>
          <rect width="284" height="160" fill="#e7f2ff" />
          <rect x="12" y="26" width="52" height="44" fill="#dee3ea" />
          <rect x="72" y="18" width="40" height="52" fill="#c9d4e2" />
          <rect x="196" y="22" width="56" height="48" fill="#dee3ea" />
          <rect x="258" y="34" width="26" height="36" fill="#c9d4e2" />
          <rect width="284" height="8" fill="#f4f7f9" />
          <rect y="70" width="284" height="14" fill="#eef1f3" />
          <rect y="84" width="284" height="76" fill="#6b747d" />
          <rect y="84" width="284" height="5" fill="#aeb9c4" />
          {/* Zebra crossing converging toward the left */}
          <path d="M18 92L54 92L66 126L26 126Z" fill="#f4f7f9" opacity="0.85" />
          <path
            d="M66 92L98 92L104 126L74 126Z"
            fill="#f4f7f9"
            opacity="0.85"
          />
          <path
            d="M114 92L142 92L144 126L118 126Z"
            fill="#f4f7f9"
            opacity="0.85"
          />
          {/* Pothole with cracked edges */}
          <ellipse cx="198" cy="122" rx="52" ry="15" fill="#171c21" />
          <ellipse cx="191" cy="119" rx="36" ry="9" fill="#42474d" />
          <path
            d="M158 116L136 108M162 128L140 134M238 116L258 106M242 128L262 132"
            stroke="#171c21"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M178 110L168 100M214 109L224 99"
            stroke="#171c21"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {variant === "streetlight" && (
        <>
          <defs>
            <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b2a40" />
              <stop offset="62%" stopColor="#123b57" />
              <stop offset="100%" stopColor="#b0762a" />
            </linearGradient>
          </defs>
          <rect width="284" height="160" fill="url(#dusk)" />
          <circle cx="34" cy="18" r="1.6" fill="#ffffff" opacity="0.7" />
          <circle cx="120" cy="12" r="1.3" fill="#ffffff" opacity="0.55" />
          <circle cx="222" cy="16" r="1.5" fill="#ffffff" opacity="0.65" />
          <circle cx="262" cy="30" r="1.2" fill="#ffffff" opacity="0.5" />
          {/* Building silhouettes */}
          <rect x="0" y="58" width="64" height="66" fill="#0e2f47" />
          <rect x="188" y="46" width="52" height="78" fill="#0e2f47" />
          <rect x="240" y="66" width="44" height="58" fill="#0b2639" />
          <rect
            x="12"
            y="70"
            width="7"
            height="9"
            fill="#fef3c7"
            opacity="0.85"
          />
          <rect
            x="30"
            y="84"
            width="7"
            height="9"
            fill="#fef3c7"
            opacity="0.6"
          />
          <rect
            x="204"
            y="62"
            width="7"
            height="9"
            fill="#fef3c7"
            opacity="0.75"
          />
          <rect
            x="222"
            y="82"
            width="7"
            height="9"
            fill="#fef3c7"
            opacity="0.5"
          />
          <rect
            x="254"
            y="80"
            width="7"
            height="9"
            fill="#fef3c7"
            opacity="0.65"
          />
          {/* Ground and road */}
          <rect y="124" width="284" height="36" fill="#171c21" />
          <rect y="124" width="284" height="4" fill="#2b3640" />
          <path
            d="M0 144H284"
            stroke="#fef3c7"
            strokeWidth="2"
            opacity="0.35"
            strokeDasharray="16 12"
          />
          {/* Unlit streetlight pole */}
          <rect x="104" y="34" width="6" height="94" rx="3" fill="#081c2b" />
          <path
            d="M107 38C122 36 134 40 140 48"
            stroke="#081c2b"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="132" y="44" width="20" height="8" rx="4" fill="#081c2b" />
          <ellipse cx="142" cy="54" rx="7" ry="3.5" fill="#72787e" />
        </>
      )}

      {variant === "water" && (
        <>
          <rect width="284" height="160" fill="#eef1f3" />
          <rect y="52" width="284" height="6" fill="#dee3ea" />
          {/* Sidewalk slabs */}
          <rect y="58" width="284" height="46" fill="#e2e8ee" />
          <path
            d="M0 81H284M71 58V104M142 58V104M213 58V104"
            stroke="#c3ccd6"
            strokeWidth="2"
          />
          {/* Curb face and road */}
          <rect y="104" width="284" height="14" fill="#aeb9c4" />
          <rect y="118" width="284" height="42" fill="#6b747d" />
          <rect y="118" width="284" height="4" fill="#8b96a1" />
          {/* Damp stain spreading from the wall crack */}
          <path
            d="M38 58C50 74 52 92 46 104L64 104C72 88 70 70 58 58Z"
            fill="#9fc6e8"
            opacity="0.55"
          />
          <path
            d="M52 60L50 84M58 62L62 88"
            stroke="#159a91"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Stream running down the curb into the puddle */}
          <path
            d="M56 60C58 80 60 98 66 112C74 128 92 136 116 137"
            stroke="#159a91"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="82" cy="122" r="3" fill="#159a91" opacity="0.75" />
          <circle cx="98" cy="133" r="2.4" fill="#159a91" opacity="0.6" />
          {/* Puddle on the asphalt */}
          <ellipse
            cx="158"
            cy="140"
            rx="86"
            ry="12"
            fill="#e7f2ff"
            opacity="0.9"
          />
          <ellipse
            cx="132"
            cy="137"
            rx="34"
            ry="5"
            fill="#ffffff"
            opacity="0.65"
          />
          <ellipse
            cx="196"
            cy="143"
            rx="22"
            ry="3.5"
            fill="#ffffff"
            opacity="0.5"
          />
        </>
      )}

      {variant === "drain" && (
        <>
          <rect width="284" height="160" fill="#6b747d" />
          {/* Sidewalk corner */}
          <path d="M0 0H284V34H96L62 68H0Z" fill="#eef1f3" />
          <path
            d="M0 68H62L96 34"
            stroke="#c3ccd6"
            strokeWidth="3"
            fill="none"
          />
          {/* Curb faces along both edges of the corner */}
          <path d="M0 68H62L96 34V50L74 74H0Z" fill="#aeb9c4" />
          <path d="M96 34H284V50H96Z" fill="#aeb9c4" />
          {/* Road centre line */}
          <path
            d="M120 160L190 84"
            stroke="#f4f7f9"
            strokeWidth="3"
            opacity="0.7"
          />
          {/* Storm drain grate at the corner */}
          <g transform="rotate(-16 112 100)">
            <rect x="76" y="86" width="72" height="28" rx="5" fill="#171c21" />
            <rect x="82" y="92" width="60" height="16" rx="3" fill="#42474d" />
            <path
              d="M92 92V108M102 92V108M112 92V108M122 92V108M132 92V108"
              stroke="#171c21"
              strokeWidth="3.5"
            />
          </g>
          {/* Standing water by the grate */}
          <ellipse
            cx="122"
            cy="126"
            rx="54"
            ry="10"
            fill="#e7f2ff"
            opacity="0.85"
          />
          <ellipse
            cx="104"
            cy="123"
            rx="20"
            ry="3.5"
            fill="#ffffff"
            opacity="0.6"
          />
          {/* Debris washed against the grate */}
          <circle cx="158" cy="104" r="3.5" fill="#006e2d" opacity="0.8" />
          <circle cx="168" cy="112" r="2.6" fill="#006e2d" opacity="0.65" />
          <circle cx="66" cy="112" r="3" fill="#006e2d" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

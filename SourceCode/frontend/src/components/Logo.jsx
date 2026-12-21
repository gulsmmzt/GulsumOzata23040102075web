import "./Logo.css"

export default function Logo({ size = "lg", className = "" }) {
  const isCompact = size === "sm"

  return (
    <div
      className={`lunarcana-logo ${isCompact ? "lunarcana-logo--sm" : "lunarcana-logo--lg"} ${className}`}
      aria-label="Lunarcana Logo"
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="lunarcana-logo__svg"
      >
        <defs>
          <linearGradient id="lunarcanaGold" x1="25%" y1="10%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#F5E2B3" />
            <stop offset="45%" stopColor="#D7B16A" />
            <stop offset="100%" stopColor="#9D763A" />
          </linearGradient>

          <radialGradient id="lunarcanaCatFill" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#1E112B" />
            <stop offset="70%" stopColor="#12091B" />
            <stop offset="100%" stopColor="#09040E" />
          </radialGradient>

          <filter id="lunarcanaGoldGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx="110"
          cy="110"
          r="84"
          stroke="url(#lunarcanaGold)"
          strokeWidth="0.9"
          strokeOpacity="0.42"
          strokeDasharray="3 5"
          className="lunarcana-logo__halo"
        />

        <path
          d="M158 46C136 33 108 32 82 44C44 62 27 108 45 147C63 186 109 203 148 185C163 178 175 167 184 154C165 166 140 168 118 158C87 144 74 108 88 77C98 56 118 43 140 41C147 41 153 43 158 46Z"
          fill="url(#lunarcanaGold)"
          fillOpacity="0.14"
          stroke="url(#lunarcanaGold)"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#lunarcanaGoldGlow)"
        />

        <path
          d="M145 53C117 48 89 62 76 88C63 114 70 146 93 164"
          stroke="url(#lunarcanaGold)"
          strokeWidth="0.85"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />

        <g filter="url(#lunarcanaGoldGlow)">
          <path
            d="M126 154C144 156 157 145 156 129C155 117 146 112 141 117C138 120 140 125 144 125"
            stroke="url(#lunarcanaGold)"
            strokeWidth="1.45"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M96 155C96 132 101 115 106 104L101 82L111 91C114 89.5 118 89.5 121 91L131 82L126 104C131 115 134 132 134 155Z"
            fill="url(#lunarcanaCatFill)"
            stroke="url(#lunarcanaGold)"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />

          <path
            d="M104 87L108 94M128 87L124 94"
            stroke="url(#lunarcanaGold)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          <ellipse cx="111.5" cy="98.5" rx="2.3" ry="1.2" fill="#F5E2B3" />
          <ellipse cx="120.5" cy="98.5" rx="2.3" ry="1.2" fill="#F5E2B3" />

          <path
            d="M113 113A3.5 3.5 0 1 0 119 113A2.7 2.7 0 1 1 113 113Z"
            fill="url(#lunarcanaGold)"
          />
        </g>

        <path
          d="M166 74L168.5 81.5L176 84L168.5 86.5L166 94L163.5 86.5L156 84L163.5 81.5L166 74Z"
          fill="#F5E2B3"
          className="lunarcana-logo__star"
        />

        <circle cx="116" cy="24" r="1.4" fill="#F5E2B3" opacity="0.85" />
      </svg>
    </div>
  )
}
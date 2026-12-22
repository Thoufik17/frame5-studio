// The signature visual: one framed edit canvas showing a brief becoming film, campaign and website.
export default function StudioCanvas() {
  return (
    <div className="canvas" role="img"
      aria-label="Illustration of a studio canvas: a video frame, a campaign audience, a website layout and an editing timeline">
      <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
      <svg viewBox="0 0 480 420" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a1a14" /><stop offset=".65" stopColor="#8a3b1c" /><stop offset="1" stopColor="#ff6b2c" />
          </linearGradient>
          <clipPath id="shot"><rect x="20" y="20" width="286" height="190" /></clipPath>
        </defs>
        <g clipPath="url(#shot)">
          <rect x="20" y="20" width="286" height="190" fill="url(#sky)" />
          <g className="pan">
            <circle cx="220" cy="142" r="34" fill="#ffd2a8" />
            <path d="M0 170l60-34 46 26 52-44 70 50 46-24 60 30v60H0z" fill="#1a100d" />
            <path d="M0 196l90-22 90 20 80-14 80 20v30H0z" fill="#0c0807" />
          </g>
          <path d="M34 46V34h12M280 34h12v12M292 184v12h-12M46 196H34v-12" stroke="#fff" strokeWidth="1.5" />
          <circle className="rec" cx="50" cy="50" r="4" fill="#fff" />
        </g>
        <g stroke="#3f3f46">
          <rect x="322" y="20" width="138" height="190" fill="#111" />
          <circle cx="391" cy="103" r="52" /><circle cx="391" cy="103" r="30" />
          <path d="M391 40v126M328 103h126" />
        </g>
        <circle className="ping" cx="391" cy="103" r="12" stroke="#FF6B2C" strokeWidth="1.5" />
        <circle cx="391" cy="103" r="7" fill="#FF6B2C" />
        <g fill="#d4d4d8"><circle cx="365" cy="80" r="3" /><circle cx="420" cy="90" r="3" /><circle cx="374" cy="136" r="3" /><circle cx="413" cy="128" r="3" /></g>
        <path d="M340 184h100M340 195h64" stroke="#71717a" strokeWidth="3" />
        <rect x="20" y="226" width="180" height="174" fill="#f4f4f5" />
        <path d="M20 246h180" stroke="#d4d4d8" />
        <g fill="#a1a1aa"><circle cx="31" cy="236" r="3" /><circle cx="42" cy="236" r="3" /></g>
        <path d="M34 266h104M34 281h72" stroke="#18181b" strokeWidth="7" />
        <rect x="34" y="297" width="52" height="16" fill="#FF6B2C" />
        <g fill="#d4d4d8"><rect x="34" y="330" width="46" height="54" /><rect x="87" y="330" width="46" height="54" /><rect x="140" y="330" width="46" height="54" /></g>
        <rect x="216" y="226" width="244" height="174" fill="#111" stroke="#3f3f46" />
        <path d="M232 244h212" stroke="#52525b" strokeWidth="6" strokeDasharray="1 11" />
        <g className="clips">
          <path d="M232 268h80v26h-80z" fill="#FF6B2C" /><path d="M316 268h60v26h-60z" fill="#9a4421" /><path d="M380 268h64v26h-64z" fill="#FF6B2C" />
          <path d="M232 304h48v26h-48zM284 304h112v26H284z" fill="#3f3f46" />
          <path d="M232 362l8-9 8 14 8-24 8 30 8-18 8 8 8-20 8 26 8-14 8 6 8-22 8 28 8-16 8 10 8-20 8 24 8-12 8 8 8-18 8 20 8-10 8 6 8-14 8 12 8-6 4 3" stroke="#a1a1aa" strokeWidth="1.5" />
        </g>
        <g className="playhead"><path d="M232 256v128" stroke="#fff" strokeWidth="1.5" /><path d="M226 250h12v7l-6 6-6-6z" fill="#fff" /></g>
      </svg>
    </div>
  )
}

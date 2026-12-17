import { Sparkles } from 'lucide-react'

/**
 * Editorial illustration of a creator: flat layered shapes, drawn in SVG so
 * there are no stock images. Purely decorative.
 */
export function HeroArt() {
  return (
    <div
      className="relative mx-auto aspect-[5/6] w-full max-w-[26rem] lg:max-w-none lg:w-[min(100%,calc((100svh-9.5rem)*0.83))]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 480" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="#050505" opacity="0.35" />
          </pattern>
          <clipPath id="frame">
            <rect x="40" y="30" width="330" height="430" rx="36" />
          </clipPath>
        </defs>

        {/* back cyan card */}
        <rect x="40" y="30" width="330" height="430" rx="36" fill="#19C8E5" transform="rotate(-5 205 245)" />
        {/* purple ring */}
        <circle cx="70" cy="395" r="62" fill="none" stroke="#A64CF0" strokeWidth="22" />

        <g clipPath="url(#frame)">
          <rect x="40" y="30" width="330" height="430" fill="#111" />
          {/* big orange sun */}
          <circle cx="215" cy="205" r="150" fill="#FF781A" />
          <circle cx="215" cy="205" r="150" fill="url(#dots)" />
          {/* lime slab */}
          <rect x="40" y="350" width="330" height="120" fill="#DFFF35" />
          <path d="M40 350 L370 318 L370 360 L40 380 Z" fill="#050505" />

          {/* shoulders / jacket */}
          <path d="M70 470 C 80 370, 140 318, 212 318 C 284 318, 344 370, 354 470 Z" fill="#050505" />
          <path d="M175 322 L212 380 L249 322" fill="none" stroke="#19C8E5" strokeWidth="9" strokeLinejoin="round" />
          {/* neck */}
          <path d="M190 262 h44 v52 c0 12 -44 12 -44 0 Z" fill="#7a4a2e" />

          {/* back hair */}
          <g fill="#140d0a">
            <circle cx="160" cy="175" r="44" />
            <circle cx="262" cy="172" r="44" />
            <circle cx="150" cy="225" r="34" />
            <circle cx="272" cy="225" r="34" />
            <circle cx="210" cy="135" r="52" />
            <circle cx="168" cy="262" r="26" />
            <circle cx="255" cy="262" r="26" />
          </g>
          {/* face */}
          <ellipse cx="212" cy="212" rx="58" ry="70" fill="#9a5d3a" />
          {/* fringe */}
          <path d="M152 180 C 165 130, 255 120, 272 182 C 248 160, 200 150, 152 180 Z" fill="#140d0a" />
          {/* ears + earrings */}
          <circle cx="155" cy="218" r="10" fill="#8a5232" />
          <circle cx="269" cy="218" r="10" fill="#8a5232" />
          <circle cx="155" cy="240" r="6" fill="#DFFF35" />
          <circle cx="269" cy="240" r="6" fill="#DFFF35" />
          {/* glasses */}
          <g>
            <rect x="166" y="196" width="40" height="30" rx="10" fill="#19C8E5" opacity="0.9" />
            <rect x="218" y="196" width="40" height="30" rx="10" fill="#19C8E5" opacity="0.9" />
            <path d="M206 208 h12" stroke="#050505" strokeWidth="4" />
            <rect x="166" y="196" width="40" height="30" rx="10" fill="none" stroke="#050505" strokeWidth="4" />
            <rect x="218" y="196" width="40" height="30" rx="10" fill="none" stroke="#050505" strokeWidth="4" />
            <path d="M174 203 l10 -2" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <path d="M226 203 l10 -2" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* smile */}
          <path d="M192 250 C 202 264, 224 264, 234 250" fill="#ff5fa2" stroke="#050505" strokeWidth="4" strokeLinecap="round" />

          {/* raised arm + phone */}
          <path d="M318 470 C 330 400, 326 340, 312 300" fill="none" stroke="#050505" strokeWidth="46" strokeLinecap="round" />
          <circle cx="310" cy="290" r="20" fill="#9a5d3a" />
          <g transform="rotate(8 312 250)">
            <rect x="290" y="196" width="46" height="84" rx="10" fill="#050505" stroke="#fff" strokeWidth="3" />
            <circle cx="302" cy="210" r="5" fill="#19C8E5" />
            <circle cx="302" cy="224" r="5" fill="#A64CF0" />
            <circle cx="326" cy="210" r="2.5" fill="#DFFF35" />
          </g>
          <path d="M296 282 q 14 -10 28 0" stroke="#7a4a2e" strokeWidth="8" strokeLinecap="round" fill="none" />
        </g>

        {/* rec badge */}
        <g transform="translate(300 60)">
          <rect width="64" height="26" rx="13" fill="#050505" />
          <circle cx="15" cy="13" r="5" fill="#FF781A">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite" />
          </circle>
          <text x="26" y="18" fill="#fff" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">REC</text>
        </g>
        {/* sparkles */}
        <path d="M20 120 l6 -18 l6 18 l18 6 l-18 6 l-6 18 l-6 -18 l-18 -6 Z" fill="#DFFF35" />
        <path d="M382 300 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 Z" fill="#fff" />
      </svg>

      {/* floating labels */}
      <span className="absolute -left-3 top-[30%] -rotate-6 animate-float rounded-full bg-cyan px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-bg shadow-lg shadow-cyan/30 sm:-left-8 sm:text-xs">
        Creator Community
      </span>
      <span className="absolute -right-2 top-[12%] rotate-6 animate-float-slow rounded-full bg-orange px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-bg shadow-lg shadow-orange/30 [animation-delay:1s] sm:-right-6 sm:text-xs">
        Real Collabs
      </span>
      <span className="absolute bottom-[6%] right-[4%] -rotate-3 animate-float inline-flex items-center gap-1.5 rounded-full border-2 border-bg bg-lime px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-bg [animation-delay:2s] sm:text-xs">
        <Sparkles className="size-3.5" />
        Create More
      </span>
    </div>
  )
}

import { Heart, Play, Sparkles } from 'lucide-react'

/**
 * Cinematic editorial illustration of a creator in a red-lit studio.
 * Drawn in SVG (no stock photos). Purely decorative.
 */
export function HeroArt() {
  return (
    <div
      className="relative mx-auto aspect-[5/6] w-full max-w-[26rem] lg:max-w-none lg:w-[min(100%,calc((100svh-9.5rem)*0.83))]"
      aria-hidden="true"
    >
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(229_27_53/0.45),transparent)] blur-2xl" />
      <svg viewBox="0 0 400 480" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#350811" />
            <stop offset="0.55" stopColor="#8F1025" />
            <stop offset="1" stopColor="#FF382F" />
          </linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FF382F" stopOpacity="0" />
            <stop offset="1" stopColor="#FF382F" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.5" stopColor="#080608" stopOpacity="0" />
            <stop offset="1" stopColor="#080608" stopOpacity="0.9" />
          </linearGradient>
          <clipPath id="frame">
            <rect x="40" y="30" width="330" height="430" rx="28" />
          </clipPath>
        </defs>

        <rect x="40" y="30" width="330" height="430" rx="28" fill="none" stroke="#E51B35" strokeOpacity="0.5" transform="rotate(-5 205 245)" />

        <g clipPath="url(#frame)">
          <rect x="40" y="30" width="330" height="430" fill="url(#bgGrad)" />
          {/* studio light rays */}
          <g fill="#FFFFFF" opacity="0.07">
            <path d="M370 30 L120 460 L190 460 Z" />
            <path d="M370 30 L240 460 L290 460 Z" />
          </g>
          {/* ring light */}
          <circle cx="300" cy="120" r="46" fill="none" stroke="#F5EDEF" strokeWidth="6" opacity="0.9" />
          <circle cx="300" cy="120" r="34" fill="none" stroke="#FF382F" strokeWidth="2" />
          {/* shoulders / jacket */}
          <path d="M60 480 C 70 372, 135 322, 212 322 C 289 322, 354 372, 364 480 Z" fill="#080608" />
          <path d="M176 326 L212 384 L248 326" fill="none" stroke="#E51B35" strokeWidth="8" strokeLinejoin="round" />
          {/* neck */}
          <path d="M190 262 h44 v54 c0 12 -44 12 -44 0 Z" fill="#6d3f29" />
          {/* back hair */}
          <g fill="#0c0807">
            <circle cx="160" cy="175" r="44" />
            <circle cx="262" cy="172" r="44" />
            <circle cx="150" cy="225" r="34" />
            <circle cx="272" cy="225" r="34" />
            <circle cx="210" cy="135" r="52" />
            <circle cx="168" cy="262" r="26" />
            <circle cx="255" cy="262" r="26" />
          </g>
          {/* face */}
          <ellipse cx="212" cy="212" rx="58" ry="70" fill="#8b5233" />
          <path d="M212 142 C 262 150, 276 210, 262 262 C 290 230, 280 150, 212 142 Z" fill="url(#rim)" opacity="0.5" />
          <path d="M152 180 C 165 130, 255 120, 272 182 C 248 160, 200 150, 152 180 Z" fill="#0c0807" />
          <circle cx="155" cy="218" r="10" fill="#7a4629" />
          <circle cx="269" cy="218" r="10" fill="#7a4629" />
          <circle cx="155" cy="240" r="6" fill="#E9C9CE" />
          <circle cx="269" cy="240" r="6" fill="#E9C9CE" />
          {/* glasses */}
          <g>
            <rect x="166" y="196" width="40" height="30" rx="10" fill="#E51B35" opacity="0.85" />
            <rect x="218" y="196" width="40" height="30" rx="10" fill="#E51B35" opacity="0.85" />
            <path d="M206 208 h12" stroke="#080608" strokeWidth="4" />
            <rect x="166" y="196" width="40" height="30" rx="10" fill="none" stroke="#080608" strokeWidth="4" />
            <rect x="218" y="196" width="40" height="30" rx="10" fill="none" stroke="#080608" strokeWidth="4" />
            <path d="M174 203 l10 -2" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <path d="M226 203 l10 -2" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          </g>
          <path d="M192 250 C 202 264, 224 264, 234 250" fill="#8F1025" stroke="#080608" strokeWidth="4" strokeLinecap="round" />

          {/* raised arm + phone */}
          <path d="M318 480 C 330 400, 326 340, 312 300" fill="none" stroke="#080608" strokeWidth="46" strokeLinecap="round" />
          <circle cx="310" cy="290" r="20" fill="#8b5233" />
          <g transform="rotate(8 312 250)">
            <rect x="290" y="196" width="46" height="84" rx="10" fill="#080608" stroke="#F5EDEF" strokeWidth="3" />
            <circle cx="302" cy="210" r="5" fill="#E51B35" />
            <circle cx="302" cy="224" r="5" fill="#FF382F" />
          </g>
          <path d="M296 282 q 14 -10 28 0" stroke="#6d3f29" strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="40" y="30" width="330" height="430" fill="url(#shade)" />
        </g>

        <rect x="40" y="30" width="330" height="430" rx="28" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" />

        <g transform="translate(60 52)">
          <rect width="64" height="26" rx="13" fill="#080608" fillOpacity="0.8" />
          <circle cx="15" cy="13" r="5" fill="#FF382F" />
          <text x="26" y="18" fill="#fff" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">REC</text>
        </g>
      </svg>

      <span className="absolute -left-3 top-[34%] inline-flex -rotate-6 items-center gap-1.5 rounded-full border border-white/15 bg-bg/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur sm:-left-8 sm:text-xs">
        <Play className="size-3.5 fill-brand text-brand" />
        New collab
      </span>
      <span className="absolute -right-2 top-[14%] inline-flex rotate-6 items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-white sm:-right-6 sm:text-xs">
        <Heart className="size-3.5 fill-white" />
        Creator Community
      </span>
      <span className="absolute bottom-[8%] right-[4%] inline-flex -rotate-3 items-center gap-1.5 rounded-full border border-white/15 bg-bg/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-rose backdrop-blur sm:text-xs">
        <Sparkles className="size-3.5" />
        Get rewarded
      </span>
    </div>
  )
}

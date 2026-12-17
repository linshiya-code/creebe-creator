import type { MockCreator } from '../../data/content'

/** Flat illustrated portrait for mock creator cards (no photos of real people). */
export function CreatorAvatar({ avatar }: { avatar: MockCreator['avatar'] }) {
  const { skin, hair, style, shirt, glasses } = avatar
  return (
    <svg viewBox="0 0 200 220" className="size-full" aria-hidden="true">
      {/* back hair */}
      {style === 'long' && <path d="M52 100 C 50 40, 150 40, 148 100 L 156 190 L 44 190 Z" fill={hair} />}
      {style === 'curly' && (
        <g fill={hair}>
          <circle cx="68" cy="82" r="28" />
          <circle cx="132" cy="82" r="28" />
          <circle cx="100" cy="60" r="34" />
          <circle cx="62" cy="114" r="22" />
          <circle cx="138" cy="114" r="22" />
        </g>
      )}
      {style === 'bun' && <circle cx="100" cy="36" r="22" fill={hair} />}

      {/* body */}
      <path d="M30 222 C 36 170, 66 150, 100 150 C 134 150, 164 170, 170 222 Z" fill={shirt} />
      <path d="M86 128 h28 v26 c0 10 -28 10 -28 0 Z" fill={skin} style={{ filter: 'brightness(0.85)' }} />

      {/* head */}
      <ellipse cx="100" cy="100" rx="38" ry="44" fill={skin} />

      {/* front hair */}
      {style === 'short' && <path d="M62 92 C 60 50, 140 46, 138 92 C 128 72, 90 66, 62 92 Z" fill={hair} />}
      {style === 'bun' && <path d="M62 96 C 60 52, 140 52, 138 96 C 120 70, 80 70, 62 96 Z" fill={hair} />}
      {style === 'long' && <path d="M62 98 C 62 54, 138 54, 138 98 C 118 66, 92 70, 62 98 Z" fill={hair} />}
      {style === 'bob' && <path d="M58 120 C 50 50, 150 50, 142 120 L 134 120 C 132 82, 68 82, 66 120 Z" fill={hair} />}
      {style === 'curly' && <path d="M64 88 C 76 62, 124 62, 136 88 C 118 78, 84 78, 64 88 Z" fill={hair} />}

      {/* face */}
      {glasses ? (
        <g fill="none" stroke="#050505" strokeWidth="4">
          <circle cx="84" cy="100" r="11" />
          <circle cx="116" cy="100" r="11" />
          <path d="M95 100 h10" />
        </g>
      ) : (
        <g fill="#050505">
          <circle cx="85" cy="100" r="4" />
          <circle cx="115" cy="100" r="4" />
        </g>
      )}
      <path d="M88 122 C 94 130, 106 130, 112 122" fill="none" stroke="#050505" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

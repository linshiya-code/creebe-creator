import { useId } from 'react'
import type { MockCreator } from '../../data/content'
import { cn } from '../../lib/cn'

type Avatar = MockCreator['avatar']

interface Props {
  avatar: Avatar
  /** Real photograph; replaces the illustration and receives the same red grade. */
  image?: string
  alt?: string
  /** Side the red key light comes from. */
  light?: 'left' | 'right'
  className?: string
}

/**
 * Cinematic portrait. Illustrated stand-in (no photos of real people) lit with a
 * crimson key light, shadow falloff and film grain. Pass `image` to use photography.
 */
export function Portrait({ avatar, image, alt = '', light = 'left', className }: Props) {
  const uid = useId().replace(/:/g, '')
  const { skin, hair, style, shirt, glasses } = avatar
  const flip = light === 'right'

  if (image) {
    return (
      <div className={cn('relative size-full overflow-hidden bg-wine', className)}>
        <img src={image} alt={alt} loading="lazy" className="size-full object-cover grayscale contrast-125" />
        <div className="absolute inset-0 bg-gradient-to-tr from-wine/90 via-crimson/40 to-ruby/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      </div>
    )
  }

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
      className={cn('size-full', className)}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <defs>
        <radialGradient id={`${uid}bg`} cx={flip ? '75%' : '25%'} cy="30%" r="90%">
          <stop offset="0" stopColor="#8f1025" />
          <stop offset="0.45" stopColor="#350811" />
          <stop offset="1" stopColor="#080608" />
        </radialGradient>
        <linearGradient id={`${uid}rim`} x1={flip ? '1' : '0'} y1="0" x2={flip ? '0' : '1'} y2="0">
          <stop offset="0" stopColor="#ff382f" stopOpacity="0.75" />
          <stop offset="0.38" stopColor="#e51b35" stopOpacity="0.18" />
          <stop offset="0.7" stopColor="#080608" stopOpacity="0.55" />
          <stop offset="1" stopColor="#080608" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${uid}fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#080608" stopOpacity="0" />
          <stop offset="1" stopColor="#080608" stopOpacity="0.9" />
        </linearGradient>
        <filter id={`${uid}blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id={`${uid}grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
        </filter>
        <clipPath id={`${uid}clip`}>
          <rect width="400" height="500" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}clip)`}>
        <rect width="400" height="500" fill={`url(#${uid}bg)`} />
        {/* light bloom behind the subject */}
        <ellipse cx={flip ? 310 : 90} cy="150" rx="110" ry="170" fill="#e51b35" opacity="0.4" filter={`url(#${uid}blur)`} />

        <g transform={flip ? 'translate(400 0) scale(-1 1)' : undefined}>
          {/* back hair */}
          {style === 'long' && <path d="M104 230 C 96 110, 304 110, 296 230 L 318 430 L 82 430 Z" fill={hair} />}
          {style === 'curly' && (
            <g fill={hair}>
              <circle cx="140" cy="175" r="52" />
              <circle cx="260" cy="175" r="52" />
              <circle cx="200" cy="130" r="62" />
              <circle cx="128" cy="236" r="40" />
              <circle cx="272" cy="236" r="40" />
            </g>
          )}
          {style === 'bun' && <circle cx="200" cy="82" r="38" fill={hair} />}

          {/* shoulders + torso */}
          <path d="M30 510 C 38 380, 110 330, 200 330 C 290 330, 362 380, 370 510 Z" fill={shirt} />
          {/* neck */}
          <path d="M170 270 h60 v64 c0 24 -60 24 -60 0 Z" fill={skin} />
          <path d="M170 270 h60 v30 c-20 14 -40 14 -60 0 Z" fill="#000" opacity="0.35" />
          {/* head */}
          <ellipse cx="200" cy="215" rx="76" ry="88" fill={skin} />

          {/* front hair */}
          {style === 'short' && <path d="M122 205 C 116 112, 284 108, 278 205 C 258 160, 170 150, 122 205 Z" fill={hair} />}
          {style === 'bun' && <path d="M124 212 C 120 118, 280 118, 276 212 C 244 164, 160 164, 124 212 Z" fill={hair} />}
          {style === 'long' && <path d="M124 214 C 124 120, 276 120, 276 214 C 238 152, 178 160, 124 214 Z" fill={hair} />}
          {style === 'bob' && <path d="M112 260 C 96 110, 304 110, 288 260 L 272 260 C 268 176, 132 176, 128 260 Z" fill={hair} />}
          {style === 'curly' && <path d="M126 196 C 150 140, 250 140, 274 196 C 238 174, 162 174, 126 196 Z" fill={hair} />}

          {/* face */}
          {glasses ? (
            <g fill="none" stroke="#080608" strokeWidth="6">
              <rect x="146" y="204" width="44" height="34" rx="14" />
              <rect x="210" y="204" width="44" height="34" rx="14" />
              <path d="M190 220 h20" />
            </g>
          ) : (
            <g fill="#080608">
              <ellipse cx="168" cy="220" rx="8" ry="5" />
              <ellipse cx="232" cy="220" rx="8" ry="5" />
            </g>
          )}
          <path d="M184 264 C 194 274, 206 274, 216 264" fill="none" stroke="#080608" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* lighting grade */}
        <rect width="400" height="500" fill={`url(#${uid}rim)`} style={{ mixBlendMode: 'multiply' }} />
        <rect width="400" height="500" fill="#e51b35" opacity="0.22" style={{ mixBlendMode: 'soft-light' }} />
        <rect width="400" height="500" fill={`url(#${uid}fade)`} />
        <rect width="400" height="500" filter={`url(#${uid}grain)`} opacity="0.18" style={{ mixBlendMode: 'overlay' }} />
      </g>
    </svg>
  )
}

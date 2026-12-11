interface IconProps {
  size?: number
  className?: string
  strokeWidth?: number
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
})

export function ChevronLeft({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M14.5 5.5 8 12l6.5 6.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronRight({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M9.5 5.5 16 12l-6.5 6.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowRight({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 12h15M13.5 6l6 6-6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpRight({ size = 16, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Close({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Sun({ size = 17, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Moon({ size = 17, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20 14.2A8.4 8.4 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function Share({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 13.5v5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Download({ size = 18, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 18.5h14" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Eye({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  )
}

export function Clock({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M12 7.4V12l3 1.8" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MessageCircle({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20.5 11.6c0 4.1-3.7 7.4-8.4 7.4-1 0-2-.2-2.9-.5l-4.4 1.4 1.4-3.8a7 7 0 0 1-2.1-4.5C4 7.5 7.7 4.2 12.4 4.2s8.1 3.3 8.1 7.4Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function Camera({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3.2" y="7.4" width="17.6" height="12" rx="2.6" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M8.4 7.4 9.7 4.8h4.6l1.3 2.6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <circle cx="12" cy="13.2" r="3.4" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  )
}

export function Video({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3" y="6.4" width="12.4" height="11.2" rx="2.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="m15.4 11 5.1-2.8v7.6L15.4 13Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function Mic({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="9" y="3.2" width="6" height="10.4" rx="3" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6v3.2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Sticker({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M20.3 13.2v-5A2.2 2.2 0 0 0 18 6H6a2.2 2.2 0 0 0-2.2 2.2V16A2.2 2.2 0 0 0 6 18.2h5.2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M20.3 13.2a6.9 6.9 0 0 1-7 7v-4.8a2.2 2.2 0 0 1 2.2-2.2h4.8Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function Image({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3.2" y="4.4" width="17.6" height="15.2" rx="2.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="8.7" cy="9.6" r="1.7" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="m4.6 17 4.8-4.7 3.4 3.3 2.8-2.6 4.2 4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function Users({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="9" cy="8.2" r="3.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M3.2 19.2c0-3.1 2.6-5.2 5.8-5.2s5.8 2.1 5.8 5.2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M15.8 5.2a3.2 3.2 0 0 1 0 6.2M17.4 14.4c2.1.6 3.4 2.3 3.4 4.8" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function Sparkle({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 2.6c.5 4.8 2.6 7 7.4 7.4-4.8.5-7 2.6-7.4 7.4-.5-4.8-2.6-7-7.4-7.4 4.8-.4 7-2.6 7.4-7.4Z" fill="currentColor" opacity="0.9" />
      <path d="M18.8 15.4c.2 1.9 1 2.7 2.9 2.9-1.9.2-2.7 1-2.9 2.9-.2-1.9-1-2.7-2.9-2.9 1.9-.2 2.7-1 2.9-2.9Z" fill="currentColor" opacity="0.55" />
    </svg>
  )
}

export function Grid({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="4" y="4" width="6.4" height="6.4" rx="1.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect x="13.6" y="4" width="6.4" height="6.4" rx="1.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect x="4" y="13.6" width="6.4" height="6.4" rx="1.4" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.4" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  )
}

export function Flame({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 21c4 0 7-2.7 7-6.4 0-2.8-1.5-5.2-4.2-7.4.2 2.2-.6 3.6-1.9 4.2.5-3.9-1.4-6.9-4.6-8.4.4 3.9-3.3 6.1-3.3 10.9C5 17.9 8 21 12 21Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  )
}

export function MoonStars({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M19 14.6A7.6 7.6 0 1 1 9.2 4.4a6 6 0 0 0 9.8 10.2Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M17.2 4.2c.2 1.4.8 2 2.2 2.2-1.4.2-2 .8-2.2 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2Z" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

export function Trash({ size = 18, className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4.8 7h14.4M9.4 7V4.8h5.2V7M6.6 7l.8 12.2h9.2L17.4 7" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ size = 16, className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="m5 12.4 4.3 4.2L19 6.8" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TelegramGlyph({ size = 22, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path
        d="M21.6 3.5 18.4 20c-.2 1-.9 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-.9.5l.3-4.6L17.7 7.8c.4-.4-.1-.6-.6-.2L6.4 14.4l-4.3-1.3c-.9-.3-1-1 .2-1.4l17-6.6c.8-.3 1.5.2 1.3 1.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

import { motion, useReducedMotion } from 'framer-motion'

export function PlaneMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path d="M22 2.6 2.4 10.4l7.9 2.7L22 2.6Z" fill="currentColor" opacity="0.95" />
      <path d="M22 2.6 10.3 13.1l.9 7.2 3.5-4.4 4.8 2.4L22 2.6Z" fill="currentColor" opacity="0.62" />
      <path d="m10.3 13.1-3 7.7 5.9-7.3-2.9-.4Z" fill="currentColor" opacity="0.4" />
    </svg>
  )
}

export function HeroPlane({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, scale: 0.94, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
    >
      <div className="relative mx-auto w-[min(68vw,278px)]">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--gold) 30%, transparent) 0%, transparent 60%)',
          }}
        />

        <svg
          viewBox="0 0 360 310"
          className="relative z-10 w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <linearGradient id="wing-top" x1="70" y1="90" x2="300" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--plane-1)" />
              <stop offset="0.4" stopColor="var(--plane-2)" />
              <stop offset="0.78" stopColor="var(--plane-3)" />
              <stop offset="1" stopColor="color-mix(in srgb, var(--plane-3) 70%, var(--bronze))" />
            </linearGradient>
            <linearGradient id="wing-right" x1="300" y1="50" x2="220" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--plane-2)" />
              <stop offset="0.45" stopColor="var(--plane-3)" />
              <stop offset="1" stopColor="color-mix(in srgb, var(--plane-4) 80%, #000)" />
            </linearGradient>
            <linearGradient id="wing-under" x1="140" y1="200" x2="290" y2="250" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--plane-4)" />
              <stop offset="0.6" stopColor="color-mix(in srgb, var(--plane-4) 72%, #000)" />
              <stop offset="1" stopColor="color-mix(in srgb, var(--plane-4) 38%, #000)" />
            </linearGradient>
            <linearGradient id="wing-fold" x1="330" y1="34" x2="158" y2="188" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--plane-1)" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="var(--plane-1)" stopOpacity="0.32" />
              <stop offset="1" stopColor="var(--plane-1)" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="wing-edge" x1="20" y1="150" x2="330" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--plane-1)" stopOpacity="0" />
              <stop offset="0.45" stopColor="var(--plane-1)" stopOpacity="0.6" />
              <stop offset="1" stopColor="var(--plane-1)" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="wing-sheen" cx="0.32" cy="0.18" r="0.75">
              <stop stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <filter id="plane-shadow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="26" stdDeviation="20" floodColor="#000" floodOpacity="0.55" />
            </filter>
            <filter id="plane-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          {/* halo + orbit */}
          <circle cx="184" cy="152" r="126" stroke="var(--gold)" strokeOpacity="0.12" strokeWidth="0.8" strokeDasharray="1 7" />
          <path d="M60 214c46-84 132-126 228-146" stroke="var(--gold)" strokeOpacity="0.18" strokeWidth="0.7" />

          {/* blurred silhouette for gold bloom */}
          <g filter="url(#plane-glow)" opacity="0.55">
            <path d="M330 34 26 150l132 38-16 84 184-46L330 34Z" fill="var(--gold)" opacity="0.85" />
          </g>

          <g className={reduced ? undefined : 'floating'} style={{ transformOrigin: '52% 55%' }} filter="url(#plane-shadow)">
            {/* upper wing */}
            <path d="M330 34 26 150l132 38L330 34Z" fill="url(#wing-top)" />
            {/* right body */}
            <path d="M330 34 158 188l198 38L330 34Z" fill="url(#wing-right)" />
            {/* underbelly */}
            <path d="m158 188-16 84 184-46-168-38Z" fill="url(#wing-under)" />

            {/* sheen over the upper wing */}
            <path d="M330 34 96 128l62 18 172-112Z" fill="url(#wing-sheen)" />

            {/* structural folds */}
            <path d="M330 34 158 188" stroke="url(#wing-fold)" strokeWidth="1.2" />
            <path d="M26 150 158 188" stroke="url(#wing-edge)" strokeWidth="1" />
            <path d="M158 188 300 226" stroke="var(--plane-1)" strokeOpacity="0.16" strokeWidth="0.9" />
            <path d="m158 188-16 84" stroke="var(--plane-1)" strokeOpacity="0.22" strokeWidth="0.9" />

            {/* rim light along the nose */}
            <path d="M330 34 302 84" stroke="var(--plane-1)" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M330 34 296 148" stroke="var(--plane-1)" strokeOpacity="0.2" strokeWidth="0.8" strokeLinecap="round" />

            {/* facet shadow near the fold */}
            <path d="m158 188 26 10-42 64 16-74Z" fill="#000" opacity="0.14" />
          </g>

          {/* constellation */}
          <g>
            <path
              d="M74 62c.4 3.7 2 5.3 5.7 5.7-3.7.4-5.3 2-5.7 5.7-.4-3.7-2-5.3-5.7-5.7 3.7-.4 5.3-2 5.7-5.7Z"
              fill="var(--gold)"
              opacity="0.7"
              className={reduced ? undefined : 'twinkle'}
            />
            <path
              d="M322 258c.3 2.6 1.4 3.7 4 4-2.6.3-3.7 1.4-4 4-.3-2.6-1.4-3.7-4-4 2.6-.3 3.7-1.4 4-4Z"
              fill="var(--gold)"
              opacity="0.5"
            />
            <path d="M314 96c.2 1.7.9 2.4 2.6 2.6-1.7.2-2.4.9-2.6 2.6-.2-1.7-.9-2.4-2.6-2.6 1.7-.2 2.4-.9 2.6-2.6Z" fill="var(--plane-1)" opacity="0.4" />
            <circle cx="282" cy="40" r="1.2" fill="var(--gold)" opacity="0.45" />
            <circle cx="52" cy="246" r="1" fill="var(--gold)" opacity="0.35" />
            <circle cx="72" cy="176" r="0.8" fill="var(--gold)" opacity="0.25" />
          </g>
        </svg>

        {/* silk waves */}
        <svg
          viewBox="0 0 400 100"
          className="pointer-events-none absolute -bottom-7 left-1/2 z-0 w-[126%] -translate-x-1/2"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="wave-stroke" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--gold)" stopOpacity="0" />
              <stop offset="0.32" stopColor="var(--gold)" stopOpacity="0.5" />
              <stop offset="0.55" stopColor="var(--plane-1)" stopOpacity="0.55" />
              <stop offset="0.8" stopColor="var(--gold)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-fill" x1="200" y1="0" x2="200" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--gold)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-20 74C60 26 110 96 200 58s120-52 220-16v58H-20V74Z" fill="url(#wave-fill)" />
          <path d="M-20 74C60 26 110 96 200 58s120-52 220-16" stroke="url(#wave-stroke)" strokeWidth="1" />
          <path d="M-20 88C70 48 130 106 214 76s130-40 206-10" stroke="url(#wave-stroke)" strokeWidth="0.7" opacity="0.55" />
        </svg>
      </div>
    </motion.div>
  )
}

import { useId } from 'react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useReducedMotion } from 'framer-motion'

export default function HourlyChart({ hourly }: { hourly: number[] }) {
  const id = useId().replace(/:/g, '')
  const reduced = useReducedMotion()
  const data = hourly.map((value, hour) => ({ hour, value }))
  const ticks = [0, 6, 12, 18, 23]

  return (
    <div className="h-[176px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 14, right: 4, left: 4, bottom: 0 }}>
          <defs>
            <linearGradient id={`hour-fill-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.32" />
              <stop offset="55%" stopColor="var(--gold)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`hour-stroke-${id}`} x1="0" y1="0" x2="100%" y2="0">
              <stop offset="0%" stopColor="var(--bronze)" />
              <stop offset="45%" stopColor="var(--gold-bright)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </linearGradient>
          </defs>
          <YAxis hide domain={[0, 'dataMax + 200']} />
          <XAxis
            dataKey="hour"
            ticks={ticks}
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--ink-faint)', fontSize: 9.5, fontFamily: 'Inter Variable, sans-serif' }}
            tickFormatter={(value: number) => String(value).padStart(2, '0')}
            dy={8}
          />
          <Tooltip
            cursor={{ stroke: 'var(--line)', strokeWidth: 1, strokeDasharray: '3 4' }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const point = payload[0]?.payload as { hour: number; value: number } | undefined
              if (!point) return null
              return (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2 shadow-xl">
                  <div className="text-[8.5px] uppercase tracking-[0.18em] text-ink-faint">
                    {String(point.hour).padStart(2, '0')}:00
                  </div>
                  <div className="serif mt-0.5 text-[18px] text-ink">
                    {point.value.toLocaleString('ru-RU')}
                  </div>
                </div>
              )
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={`url(#hour-stroke-${id})`}
            strokeWidth={1.6}
            fill={`url(#hour-fill-${id})`}
            isAnimationActive={!reduced}
            animationDuration={1300}
            dot={false}
            activeDot={{ r: 3, fill: 'var(--gold-bright)', stroke: 'var(--bg)', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

import { useId } from 'react'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useReducedMotion } from 'framer-motion'
import type { MonthlyPoint } from '../types'

export default function ActivityChart({
  data,
  peakIndex,
}: {
  data: MonthlyPoint[]
  peakIndex: number
}) {
  const id = useId().replace(/:/g, '')
  const reduced = useReducedMotion()

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 18, right: 2, left: 2, bottom: 0 }} barCategoryGap="26%">
          <defs>
            <linearGradient id={`bar-gold-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--plane-1)" />
              <stop offset="38%" stopColor="var(--gold)" />
              <stop offset="100%" stopColor="var(--bronze)" />
            </linearGradient>
            <linearGradient id={`bar-dim-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--bronze)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <YAxis hide domain={[0, 'dataMax']} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--ink-faint)', fontSize: 9.5, fontFamily: 'Inter Variable, sans-serif', letterSpacing: 1 }}
            dy={8}
          />
          <Tooltip
            cursor={{ fill: 'var(--surface)', radius: 6 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null
              return (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-raised)] px-3 py-2 shadow-xl">
                  <div className="text-[8.5px] uppercase tracking-[0.18em] text-ink-faint">{label} 2026</div>
                  <div className="serif mt-0.5 text-[19px] text-ink">
                    {Number(payload[0]?.value ?? 0).toLocaleString('ru-RU')}
                  </div>
                </div>
              )
            }}
          />
          <Bar
            dataKey="value"
            radius={[3, 3, 1, 1]}
            maxBarSize={22}
            isAnimationActive={!reduced}
            animationDuration={1100}
            animationEasing="ease-out"
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={index === peakIndex ? `url(#bar-gold-${id})` : `url(#bar-dim-${id})`}
                radius={3}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

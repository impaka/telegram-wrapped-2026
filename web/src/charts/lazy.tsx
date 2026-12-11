import { lazy, Suspense } from 'react'

const ActivityChart = lazy(() => import('../charts/ActivityChart'))
const HourlyChart = lazy(() => import('../charts/HourlyChart'))

function ChartSkeleton({ height = 200 }: { height?: number }) {
  return (
    <div className="flex w-full items-end justify-between gap-2 px-1" style={{ height }}>
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className="w-full rounded-t-[3px] bg-[var(--line-faint)] shimmer"
          style={{
            height: `${24 + ((i * 37) % 58)}%`,
            backgroundImage:
              'linear-gradient(90deg, var(--line-faint), var(--line), var(--line-faint))',
          }}
        />
      ))}
    </div>
  )
}

export function LazyActivityChart(props: { data: { month: string; value: number }[]; peakIndex: number }) {
  return (
    <Suspense fallback={<ChartSkeleton height={200} />}>
      <ActivityChart {...props} />
    </Suspense>
  )
}

export function LazyHourlyChart({ hourly }: { hourly: number[] }) {
  return (
    <Suspense fallback={<ChartSkeleton height={176} />}>
      <HourlyChart hourly={hourly} />
    </Suspense>
  )
}

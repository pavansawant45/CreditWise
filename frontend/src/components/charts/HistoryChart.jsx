import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  formatDay,
  formatMonth,
  formatShortDay,
  formatShortMonth,
  formatTime,
} from '../../utils/format.js'

// Reusable chart for one value over time.
// dataKey is the field to draw, for example 'creditScore' or 'creditUtilization'.
// Sample data has one entry a month. Real data has one entry for each saved change.
function HistoryChart({
  history,
  isSample,
  dataKey,
  name,
  color,
  domain,
  ticks,
  unit = '',
  guideline,
  height = 260,
}) {
  return (
    <div className="chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 300, height }}>
        <LineChart data={history} margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis
            dataKey="createdAt"
            tickFormatter={isSample ? formatShortMonth : formatShortDay}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            minTickGap={16}
          />
          <YAxis
            domain={domain}
            ticks={ticks}
            unit={unit}
            tickLine={false}
            axisLine={false}
            width={48}
          />
          <Tooltip
            labelFormatter={(date) =>
              isSample ? formatMonth(date) : `${formatDay(date)}, ${formatTime(date)}`
            }
            formatter={(value) => [`${value}${unit}`, isSample ? `Sample ${name}` : name]}
            contentStyle={{ borderRadius: 8, borderColor: 'var(--line)' }}
          />
          {guideline && (
            <ReferenceLine
              y={guideline}
              stroke="var(--muted)"
              strokeDasharray="4 4"
              label={{ value: `${guideline}${unit} guideline`, position: 'insideBottomLeft' }}
            />
          )}
          <Line
            type="linear"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={{ r: 3, fill: color, strokeWidth: 0 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default HistoryChart

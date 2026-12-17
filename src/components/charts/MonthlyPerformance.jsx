import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-strong)] px-3.5 py-2.5 shadow-xl text-xs">
      <p className="font-mono-tabular font-semibold text-[var(--text-primary)] mb-1">
        {label} (Demo)
      </p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-[var(--text-secondary)] tabular-nums">
          {entry.name}:{' '}
          <span className="font-semibold text-[var(--accent)]">{entry.value}</span>
        </p>
      ))}
    </div>
  );
}

export function MonthlyPerformance({ data }) {
  return (
    <div className="h-64 sm:h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="processGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.28} />
              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="var(--text-secondary)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="var(--text-secondary)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            domain={[50, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="processScore"
            name="Process Score"
            stroke="var(--accent)"
            strokeWidth={2}
            fill="url(#processGrad)"
          />
          <Area
            type="monotone"
            dataKey="consistencyIndex"
            name="Consistency Index"
            stroke="var(--text-secondary)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="none"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

import {
  Bar,
  BarChart,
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
      <p className="font-mono-tabular font-semibold text-[var(--text-primary)] mb-1">{label}</p>
      <p className="text-[var(--text-secondary)] tabular-nums">
        Sample Sessions:{' '}
        <span className="font-semibold text-[var(--accent)]">{payload[0].value}</span>
      </p>
    </div>
  );
}

export function TradingActivity({ data }) {
  return (
    <div className="h-64 sm:h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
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
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-surface)' }} />
          <Bar
            dataKey="sessions"
            fill="var(--accent)"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

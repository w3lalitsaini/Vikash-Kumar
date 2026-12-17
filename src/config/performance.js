/**
 * Performance Dashboard Configuration
 * IMPORTANT: No verified trading records have been supplied yet.
 * Set `enabled: false` to hide the entire section until verified records are available.
 * All data below is strictly neutral, illustrative demo data for layout & visualization only.
 */
export const performanceConfig = {
  enabled: true,
  isDemoMode: true,
  demoBadge: 'Illustrative Demo Data',
  demoNotice:
    'No verified performance records are published yet. Charts below display neutral sample data strictly for interface demonstration.',
  summaryMetrics: [
    {
      id: 'focus-horizon',
      label: 'Primary Timeframes',
      value: 'Intraday & Swing',
      note: 'Client-specified focus',
    },
    {
      id: 'risk-rule',
      label: 'Sample R:R Framework',
      value: '1 : 2.0',
      note: 'Illustrative benchmark',
    },
    {
      id: 'journal-cadence',
      label: 'Review Cadence',
      value: 'Daily / Weekly',
      note: 'Process tracking',
    },
    {
      id: 'data-status',
      label: 'Record Status',
      value: 'Demo Mode',
      note: 'Awaiting verified logs',
    },
  ],
  monthlyIndexData: [
    { month: 'Jan', processScore: 68, consistencyIndex: 62 },
    { month: 'Feb', processScore: 72, consistencyIndex: 66 },
    { month: 'Mar', processScore: 65, consistencyIndex: 64 },
    { month: 'Apr', processScore: 76, consistencyIndex: 71 },
    { month: 'May', processScore: 79, consistencyIndex: 74 },
    { month: 'Jun', processScore: 74, consistencyIndex: 73 },
    { month: 'Jul', processScore: 82, consistencyIndex: 78 },
    { month: 'Aug', processScore: 85, consistencyIndex: 81 },
  ],
  activityDistribution: [
    { label: 'Intraday Setups', sessions: 14 },
    { label: 'Swing Reviews', sessions: 9 },
    { label: 'No-Trade Days', sessions: 6 },
    { label: 'Chart Audits', sessions: 11 },
  ],
  outcomeBreakdown: [
    { name: 'Rule-Aligned Wins', value: 48, type: 'positive' },
    { name: 'Controlled Losses', value: 32, type: 'loss' },
    { name: 'Breakeven / Scratched', value: 20, type: 'neutral' },
  ],
  riskRewardSeries: [
    { setup: 'S1', risk: 1, reward: 2.1 },
    { setup: 'S2', risk: 1, reward: 1.8 },
    { setup: 'S3', risk: 1, reward: 2.4 },
    { setup: 'S4', risk: 1, reward: 1.5 },
    { setup: 'S5', risk: 1, reward: 2.6 },
    { setup: 'S6', risk: 1, reward: 2.0 },
  ],
};

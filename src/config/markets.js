export const marketsConfig = {
  sectionNote:
    'The categories below represent financial market interests and analytical focus areas.',
  items: [
    {
      id: 'indian-equities',
      code: 'NSE / BSE',
      name: 'Indian Stock Market',
      status: 'Focus Area',
      enabled: true,
      description:
        'Tracking benchmark indices, sectoral rotation, and liquid large-cap and mid-cap equities across domestic sessions.',
      approach:
        'Multi-timeframe structure, volume confirmation, and intraday/swing level mapping.',
      metricsLabel: 'Session Focus',
      metricsValue: '09:15 – 15:30 IST',
      sparkline: [42, 45, 43, 49, 53, 51, 58, 62, 60, 67],
    },
    {
      id: 'forex',
      code: 'FX MAJORS',
      name: 'Forex Markets',
      status: 'Focus Area',
      enabled: true,
      description:
        'Observing major currency pairs, macroeconomic rate expectations, and cross-session liquidity transitions.',
      approach:
        'Session high/low structure, clean price action, and macro event awareness.',
      metricsLabel: 'Key Sessions',
      metricsValue: 'London / NY Overlap',
      sparkline: [55, 52, 54, 50, 48, 53, 57, 56, 61, 63],
    },
    {
      id: 'crypto',
      code: 'DIGITAL ASSETS',
      name: 'Cryptocurrency Markets',
      status: 'Focus Area',
      enabled: true,
      description:
        'Studying high-beta digital assets, 24/7 market structure shifts, and volatility expansion cycles.',
      approach:
        'Strict volatility-adjusted sizing, key support/resistance, and sentiment discipline.',
      metricsLabel: 'Market Cadence',
      metricsValue: '24/7 Continuous',
      sparkline: [30, 38, 35, 46, 42, 51, 48, 59, 64, 61],
    },
    {
      id: 'commodities',
      code: 'MCX / GLOBAL',
      name: 'Commodities',
      status: 'Focus Area',
      enabled: true,
      description:
        'Following precious metals and energy benchmarks driven by global supply-demand and dollar dynamics.',
      approach:
        'Trend continuation structures, breakout retests, and macro correlation tracking.',
      metricsLabel: 'Primary Benchmarks',
      metricsValue: 'Gold · Silver · Crude',
      sparkline: [48, 49, 52, 50, 55, 58, 57, 60, 62, 65],
    },
    {
      id: 'us-equities',
      code: 'NYSE / NASDAQ',
      name: 'US Stock Market',
      status: 'Focus Area',
      enabled: true,
      description:
        'Analyzing US index futures, mega-cap technology leaders, and broader global risk-on/risk-off sentiment.',
      approach:
        'Swing structure, earnings-cycle awareness, and intermarket breadth observation.',
      metricsLabel: 'Session Focus',
      metricsValue: 'US Market Hours',
      sparkline: [50, 53, 51, 56, 59, 62, 60, 66, 69, 72],
    },
  ],
};

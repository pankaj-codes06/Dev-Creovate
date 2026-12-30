import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{label} · Demo data</div>
      <div className="custom-tooltip-value">
        {point.views.toLocaleString()} views
      </div>
      <div className="custom-tooltip-meta">
        Engagement: {point.engagement.toFixed(1)}%
      </div>
    </div>
  );
}

function formatYAxis(value) {
  if (value >= 1000) {
    return `${Math.round(value / 1000)}k`;
  }
  return value;
}

function formatCompact(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toLocaleString();
}

export default function AnalyticsPreviewCard({ dataByRange }) {
  const [range, setRange] = useState('7d');
  const chartData = dataByRange[range] || [];

  const summary = useMemo(() => {
    if (!chartData.length) {
      return { totalViews: 0, avgViews: 0, avgEngagement: '0.0', peakLabel: '—' };
    }
    const totalViews = chartData.reduce((sum, item) => sum + item.views, 0);
    const avgViews = Math.round(totalViews / chartData.length);
    const avgEngagement = (
      chartData.reduce((sum, item) => sum + item.engagement, 0) /
      chartData.length
    ).toFixed(1);
    const peak = chartData.reduce(
      (best, item) => (item.views > best.views ? item : best),
      chartData[0]
    );
    return { totalViews, avgViews, avgEngagement, peakLabel: peak.label };
  }, [chartData]);

  return (
    <section className="card" aria-labelledby="analytics-preview-title">
      <div className="card-header">
        <div className="card-title-group">
          <h2 id="analytics-preview-title" className="card-title">
            Performance Overview
          </h2>
          <p className="card-subtitle">
            Sample channel reach — demo-only data
          </p>
        </div>

        <div
          className="segmented-control"
          role="group"
          aria-label="Select chart time range"
        >
          <button
            type="button"
            className={`segment-btn ${range === '7d' ? 'active' : ''}`}
            aria-pressed={range === '7d'}
            onClick={() => setRange('7d')}
          >
            7D
          </button>
          <button
            type="button"
            className={`segment-btn ${range === '30d' ? 'active' : ''}`}
            aria-pressed={range === '30d'}
            onClick={() => setRange('30d')}
          >
            30D
          </button>
        </div>
      </div>

      {/* Period Summary Strip */}
      <div className="chart-summary-strip" aria-label="Selected period summary">
        <div className="chart-summary-item">
          <span className="chart-summary-label">Period views</span>
          <span className="chart-summary-value">
            {formatCompact(summary.totalViews)}
          </span>
        </div>
        <div className="chart-summary-item">
          <span className="chart-summary-label">
            Avg. / {range === '7d' ? 'day' : 'week'}
          </span>
          <span className="chart-summary-value">
            {formatCompact(summary.avgViews)}
          </span>
        </div>
        <div className="chart-summary-item">
          <span className="chart-summary-label">Avg. engagement</span>
          <span className="chart-summary-value">{summary.avgEngagement}%</span>
        </div>
        <div className="chart-summary-item">
          <span className="chart-summary-label">Peak</span>
          <span className="chart-summary-value">{summary.peakLabel}</span>
        </div>
      </div>

      <div className="chart-body">
        <div
          className="chart-container"
          role="img"
          aria-label={`Area chart showing sample views over ${
            range === '7d' ? '7 days' : '30 days'
          }`}
        >
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 16, left: -12, bottom: 2 }}
            >
              <defs>
                <linearGradient id="creovateViewsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#EDF2F7"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={formatYAxis}
                tick={{ fill: '#64748B', fontSize: 12 }}
              />
              {summary.avgViews > 0 && (
                <ReferenceLine
                  y={summary.avgViews}
                  stroke="#A78BFA"
                  strokeDasharray="5 5"
                  strokeWidth={1.25}
                />
              )}
              <Tooltip
                content={<ChartTooltip />}
                cursor={{
                  stroke: '#8B5CF6',
                  strokeWidth: 1,
                  strokeDasharray: '4 4',
                }}
              />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#8B5CF6"
                strokeWidth={2.5}
                fill="url(#creovateViewsFill)"
                animationDuration={400}
                dot={{
                  r: 3,
                  fill: '#FFFFFF',
                  stroke: '#8B5CF6',
                  strokeWidth: 1.75,
                }}
                activeDot={{
                  r: 5.5,
                  fill: '#8B5CF6',
                  stroke: '#FFFFFF',
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-footnote">
          <div className="chart-legend-group">
            <span className="chart-legend-item">
              <span className="chart-legend-swatch" aria-hidden="true" />
              Views (demo)
            </span>
            <span className="chart-legend-item">
              <span
                className="chart-legend-swatch chart-legend-swatch-dashed"
                aria-hidden="true"
              />
              Period avg.
            </span>
          </div>
          <span>Live social integrations arrive in a future milestone.</span>
        </div>
      </div>
    </section>
  );
}

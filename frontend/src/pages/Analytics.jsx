import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Layers,
  Send,
  CalendarClock,
  FilePenLine,
  Clock,
  BarChart3,
  Info,
} from 'lucide-react';
import { ANALYTICS_SERIES } from '../data/dashboardData';
import {
  ANALYTICS_RANGES,
  filterItemsByDateRange,
  calculateStatusSummary,
  buildPlatformDistribution,
  buildTypeDistribution,
  buildMonthlyActivity,
} from '../data/analyticsUtils';
import AnalyticsPreviewCard from '../components/ui/AnalyticsPreviewCard';
import EmptyState from '../components/ui/EmptyState';

function SimpleCountTooltip({ active, payload, label, suffix = 'items' }) {
  if (!active || !payload || !payload.length) return null;
  const entry = payload[0].payload;

  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{label || entry.name}</div>
      <div className="custom-tooltip-value">
        {entry.value} {entry.value === 1 ? 'item' : suffix}
      </div>
      {typeof entry.percent === 'number' && (
        <div className="custom-tooltip-meta">{entry.percent}% of selection</div>
      )}
    </div>
  );
}

function MonthlyTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{label}</div>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="custom-tooltip-row"
        >
          <span
            className="tooltip-swatch"
            style={{ backgroundColor: entry.color }}
            aria-hidden="true"
          />
          <span>{entry.name}:</span>
          <strong>{entry.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default function Analytics({ items, onNavigate }) {
  const [rangeId, setRangeId] = useState('all');

  const { filtered, invalidDateCount } = useMemo(
    () => filterItemsByDateRange(items, rangeId),
    [items, rangeId]
  );

  const statusSummary = useMemo(
    () => calculateStatusSummary(filtered),
    [filtered]
  );

  const statusChartData = useMemo(
    () => statusSummary.distribution.filter((d) => d.value > 0),
    [statusSummary.distribution]
  );

  const platformData = useMemo(
    () => buildPlatformDistribution(filtered),
    [filtered]
  );

  const typeData = useMemo(
    () => buildTypeDistribution(filtered),
    [filtered]
  );

  const monthlyActivity = useMemo(
    () => buildMonthlyActivity(filtered),
    [filtered]
  );

  const activeRangeLabel =
    ANALYTICS_RANGES.find((r) => r.id === rangeId)?.label || 'All time';

  const kpiCards = [
    {
      id: 'total',
      label: 'Total Content',
      value: statusSummary.total,
      icon: Layers,
    },
    {
      id: 'published',
      label: 'Published Content',
      value: statusSummary.published,
      icon: Send,
    },
    {
      id: 'scheduled',
      label: 'Scheduled Content',
      value: statusSummary.scheduled,
      icon: CalendarClock,
    },
    {
      id: 'draft',
      label: 'Draft Content',
      value: statusSummary.draft,
      icon: FilePenLine,
    },
    {
      id: 'in-review',
      label: 'In Review',
      value: statusSummary.inReview,
      icon: Clock,
    },
  ];

  const hasData = filtered.length > 0;
  const isLibraryEmpty = items.length === 0;

  return (
    <div className="analytics-page">
      {/* Header & Date Range Filter */}
      <div className="page-header">
        <div>
          <div className="page-title-row">
            <h1 className="page-title">Analytics</h1>
            <span className="count-pill count-pill-lg">
              {activeRangeLabel} · {filtered.length}{' '}
              {filtered.length === 1 ? 'record' : 'records'}
            </span>
          </div>
          <p className="page-subtitle">
            Content workflow metrics calculated from your saved Content Library.
          </p>
        </div>

        <div
          className="segmented-control analytics-range-control"
          role="group"
          aria-label="Filter analytics by date range"
        >
          {ANALYTICS_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              className={`segment-btn ${rangeId === range.id ? 'active' : ''}`}
              aria-pressed={rangeId === range.id}
              onClick={() => setRangeId(range.id)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Invalid date notice if applicable */}
      {invalidDateCount > 0 && (
        <div className="notice-banner notice-warning" role="status">
          <Info size={16} aria-hidden="true" />
          <span>
            {invalidDateCount}{' '}
            {invalidDateCount === 1 ? 'record has' : 'records have'} missing or
            invalid dates
            {rangeId !== 'all'
              ? ` and ${
                  invalidDateCount === 1 ? 'was' : 'were'
                } excluded from this date range.`
              : '.'}
          </span>
        </div>
      )}

      {/* Five Real Content KPIs */}
      <section aria-label="Content analytics summary" className="analytics-kpi-grid">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.id} className="stat-card analytics-stat-card">
              <div className="stat-card-header">
                <span className="stat-label">{card.label}</span>
                <span className="stat-icon-wrap" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.9} />
                </span>
              </div>
              <div className="stat-value">{card.value}</div>
            </article>
          );
        })}
      </section>

      {/* Real Content Charts Grid */}
      {hasData ? (
        <div className="analytics-charts-grid">
          {/* 1. Status Distribution (Donut) */}
          <section className="card" aria-labelledby="chart-status-title">
            <div className="card-header">
              <div className="card-title-group">
                <h2 id="chart-status-title" className="card-title">
                  Content Status Distribution
                </h2>
                <p className="card-subtitle">
                  Breakdown by workflow status ({activeRangeLabel})
                </p>
              </div>
            </div>

            <div className="analytics-donut-body">
              <div className="analytics-donut-wrap">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={86}
                      paddingAngle={2}
                      strokeWidth={0}
                      animationDuration={400}
                    >
                      {statusChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<SimpleCountTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center-label" aria-hidden="true">
                  <span className="donut-center-value">{statusSummary.total}</span>
                  <span className="donut-center-sub">Total</span>
                </div>
              </div>

              <ul className="analytics-legend-list" aria-label="Status breakdown">
                {statusSummary.distribution.map((entry) => (
                  <li key={entry.name} className="analytics-legend-row">
                    <span className="analytics-legend-left">
                      <span
                        className="cal-legend-dot"
                        style={{ backgroundColor: entry.color }}
                        aria-hidden="true"
                      />
                      <span>{entry.name}</span>
                    </span>
                    <span className="analytics-legend-nums">
                      <strong>{entry.value}</strong>
                      <span>{entry.percent}%</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 2. Platform Distribution */}
          <section className="card" aria-labelledby="chart-platform-title">
            <div className="card-header">
              <div className="card-title-group">
                <h2 id="chart-platform-title" className="card-title">
                  Platform Distribution
                </h2>
                <p className="card-subtitle">
                  Content items grouped by target channel
                </p>
              </div>
              <span className="count-pill">{platformData.length} active</span>
            </div>
            <div className="chart-body">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={platformData}
                    layout="vertical"
                    margin={{ top: 4, right: 18, left: 8, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#EDF2F7"
                    />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748B', fontSize: 12 }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={76}
                      interval={0}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }}
                    />
                    <Tooltip
                      content={<SimpleCountTooltip />}
                      cursor={{ fill: 'rgba(139, 92, 246, 0.06)' }}
                    />
                    <Bar
                      dataKey="value"
                      name="Items"
                      fill="#8B5CF6"
                      radius={[0, 6, 6, 0]}
                      barSize={22}
                      animationDuration={400}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* 3. Content Type Distribution */}
          <section className="card" aria-labelledby="chart-type-title">
            <div className="card-header">
              <div className="card-title-group">
                <h2 id="chart-type-title" className="card-title">
                  Content Type Distribution
                </h2>
                <p className="card-subtitle">
                  Formats represented in your selected range
                </p>
              </div>
              <span className="count-pill">{typeData.length} types</span>
            </div>
            <div className="chart-body">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={typeData}
                    margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#EDF2F7"
                    />
                    <XAxis
                      dataKey="name"
                      interval={0}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748B', fontSize: 11.5 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748B', fontSize: 12 }}
                    />
                    <Tooltip
                      content={<SimpleCountTooltip />}
                      cursor={{ fill: 'rgba(167, 139, 250, 0.1)' }}
                    />
                    <Bar
                      dataKey="value"
                      name="Items"
                      fill="#A78BFA"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                      animationDuration={400}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* 4. Monthly Creation & Publishing Activity */}
          <section className="card" aria-labelledby="chart-monthly-title">
            <div className="card-header">
              <div className="card-title-group">
                <h2 id="chart-monthly-title" className="card-title">
                  Monthly Creation &amp; Publishing
                </h2>
                <p className="card-subtitle">
                  Items created vs. published by calendar month
                </p>
              </div>
            </div>
            <div className="chart-body">
              {monthlyActivity.length > 0 ? (
                <>
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <BarChart
                        data={monthlyActivity}
                        margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#EDF2F7"
                        />
                        <XAxis
                          dataKey="label"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#64748B', fontSize: 12 }}
                        />
                        <YAxis
                          allowDecimals={false}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#64748B', fontSize: 12 }}
                        />
                        <Tooltip
                          content={<MonthlyTooltip />}
                          cursor={{ fill: 'rgba(139, 92, 246, 0.06)' }}
                        />
                        <Bar
                          dataKey="created"
                          name="Created"
                          fill="#8B5CF6"
                          radius={[5, 5, 0, 0]}
                          maxBarSize={32}
                          animationDuration={400}
                        />
                        <Bar
                          dataKey="published"
                          name="Published"
                          fill="#059669"
                          radius={[5, 5, 0, 0]}
                          maxBarSize={32}
                          animationDuration={400}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="chart-footnote">
                    <div className="chart-legend-group">
                      <span className="chart-legend-item">
                        <span
                          className="chart-legend-swatch"
                          style={{ backgroundColor: '#8B5CF6' }}
                          aria-hidden="true"
                        />
                        Created
                      </span>
                      <span className="chart-legend-item">
                        <span
                          className="chart-legend-swatch"
                          style={{ backgroundColor: '#059669' }}
                          aria-hidden="true"
                        />
                        Published
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState
                  icon={BarChart3}
                  title="No dated activity"
                  description="Add valid creation or scheduled dates to see monthly trends."
                />
              )}
            </div>
          </section>
        </div>
      ) : (
        <section className="card">
          <EmptyState
            icon={BarChart3}
            title={
              isLibraryEmpty
                ? 'No content to analyze yet'
                : `No content in ${activeRangeLabel.toLowerCase()}`
            }
            description={
              isLibraryEmpty
                ? 'Add items in Content Library to generate live status, platform, type, and monthly activity analytics.'
                : 'Try switching to a wider date range such as "All time", or add new content.'
            }
            actionLabel={isLibraryEmpty ? 'Open Content Library' : 'Show All time'}
            onAction={
              isLibraryEmpty
                ? () => onNavigate('content-library')
                : () => setRangeId('all')
            }
          />
        </section>
      )}

      {/* Clearly Separated Demo-Only Social Performance Preview */}
      <section
        className="analytics-demo-section"
        aria-labelledby="demo-performance-heading"
      >
        <div className="analytics-demo-banner">
          <div>
            <div className="card-title-row">
              <h2 id="demo-performance-heading" className="analytics-demo-title">
                Sample Social Performance Preview
              </h2>
              <span className="demo-chip">
                <span className="demo-chip-dot" aria-hidden="true" />
                Demo Data Only
              </span>
            </div>
            <p className="analytics-demo-note">
              Views and engagement metrics below are static sample previews —
              never derived from your Content Library counts. Real social
              metrics require future API integrations.
            </p>
          </div>
        </div>

        <AnalyticsPreviewCard dataByRange={ANALYTICS_SERIES} />
      </section>
    </div>
  );
}

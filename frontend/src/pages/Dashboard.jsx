import React, { useMemo, useState } from 'react';
import {
  Calendar,
  ArrowRight,
  FileText,
  Wallet,
  CalendarClock,
  AlertTriangle,
  X,
} from 'lucide-react';
import {
  CREATOR_PROFILE,
  DEMO_REVENUE_KPI,
  ANALYTICS_SERIES,
} from '../data/dashboardData';
import StatCard from '../components/ui/StatCard';
import AnalyticsPreviewCard from '../components/ui/AnalyticsPreviewCard';
import StatusBadge from '../components/ui/StatusBadge';
import EmptyState from '../components/ui/EmptyState';

const RECENT_STATUS_FILTERS = [
  'All',
  'Published',
  'Scheduled',
  'In Review',
  'Draft',
];

function formatCurrentDate() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

export default function Dashboard({
  stats,
  totalLibraryCount,
  searchQuery,
  onClearSearch,
  recentContent,
  upcomingContent,
  storageWarning,
  onDismissWarning,
  onNavigate,
}) {
  const [recentStatus, setRecentStatus] = useState('All');

  const formattedDate = formatCurrentDate();
  const trimmedQuery = searchQuery.trim();
  const isLibraryEmpty = totalLibraryCount === 0;

  const visibleRecent = useMemo(() => {
    if (recentStatus === 'All') return recentContent;
    return recentContent.filter((item) => item.status === recentStatus);
  }, [recentContent, recentStatus]);

  const handleResetFilters = () => {
    setRecentStatus('All');
    onClearSearch();
  };

  return (
    <div>
      {/* Welcome Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {CREATOR_PROFILE.firstName}
          </h1>
          <p className="page-subtitle">
            Your creativity. One command center.
          </p>
        </div>

        <div className="page-header-meta">
          <span className="date-chip">
            <Calendar size={15} color="#64748B" aria-hidden="true" />
            {formattedDate}
          </span>
          <span
            className="demo-chip"
            title="Content counts sync with localStorage Content Library; Revenue & chart remain demo previews"
          >
            <span className="demo-chip-dot" aria-hidden="true" />
            Local sync · Demo analytics
          </span>
        </div>
      </div>

      {/* Recovery warning if malformed localStorage was encountered */}
      {storageWarning && (
        <div
          className="notice-banner notice-warning"
          role="alert"
          style={{ marginBottom: 18 }}
        >
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Saved Content Library data was unreadable or partially corrupted, so Creovate safely restored valid defaults.
          </span>
          <button
            type="button"
            className="notice-dismiss-btn"
            onClick={onDismissWarning}
            aria-label="Dismiss warning"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Active Search Banner */}
      {trimmedQuery && (
        <div className="search-filter-banner" role="status" aria-live="polite">
          <span>
            Filtering Overview by &ldquo;<strong>{trimmedQuery}</strong>&rdquo; (
            {recentContent.length} recent · {upcomingContent.length} upcoming)
          </span>
          <button
            type="button"
            className="search-filter-clear"
            onClick={onClearSearch}
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Four Dynamic Content Library KPIs */}
      <section aria-label="Content library statistics" className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            delta={stat.delta}
            context={stat.context}
            icon={stat.icon}
          />
        ))}
      </section>

      {/* Clearly Separated Demo-Only Revenue KPI */}
      <section
        className="revenue-demo-bar"
        aria-label="Revenue demo preview"
      >
        <div className="revenue-demo-left">
          <span className="revenue-demo-icon" aria-hidden="true">
            <Wallet size={17} strokeWidth={1.9} />
          </span>
          <div>
            <div className="revenue-demo-title-row">
              <span className="revenue-demo-label">{DEMO_REVENUE_KPI.label}</span>
              <span className="revenue-demo-value">{DEMO_REVENUE_KPI.value}</span>
              <span className="stat-delta">{DEMO_REVENUE_KPI.delta}</span>
              <span className="count-pill">Demo only</span>
            </div>
            <p className="revenue-demo-note">{DEMO_REVENUE_KPI.note}</p>
          </div>
        </div>
        <button
          type="button"
          className="card-link-btn"
          onClick={() => onNavigate('revenue')}
        >
          Revenue Manager
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </section>

      {/* Analytics Preview + Upcoming Scheduled Content */}
      <div className="dashboard-main-grid">
        <AnalyticsPreviewCard dataByRange={ANALYTICS_SERIES} />

        <section className="card" aria-labelledby="upcoming-content-title">
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-title-row">
                <h2 id="upcoming-content-title" className="card-title">
                  Upcoming Content
                </h2>
                <span className="count-pill">{upcomingContent.length}</span>
              </div>
              <p className="card-subtitle">
                Scheduled items ordered by nearest date
              </p>
            </div>
            <button
              type="button"
              className="card-link-btn"
              onClick={() => onNavigate('content-library')}
            >
              Manage
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          {upcomingContent.length > 0 ? (
            <ul className="upcoming-list">
              {upcomingContent.map((item) => (
                <li key={item.id} className="upcoming-item">
                  <div className="upcoming-item-top">
                    <span className="upcoming-title">{item.title}</span>
                    <StatusBadge status={item.status} />
                  </div>
                  <div className="upcoming-item-meta">
                    <span className="platform-tag">{item.platform}</span>
                    <span className="type-pill">{item.contentType}</span>
                    <span className="meta-inline">
                      <CalendarClock size={13} aria-hidden="true" />
                      {item.scheduledLabel}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={CalendarClock}
              title={
                isLibraryEmpty
                  ? 'No scheduled content yet'
                  : trimmedQuery
                    ? 'No upcoming matches'
                    : 'No Scheduled items'
              }
              description={
                isLibraryEmpty
                  ? 'Add content in your Content Library and mark it Scheduled to see it here.'
                  : trimmedQuery
                    ? `No Scheduled items match "${trimmedQuery}".`
                    : 'Mark any Content Library item as Scheduled to add it to your upcoming queue.'
              }
              actionLabel={
                trimmedQuery ? 'Clear search' : 'Open Content Library'
              }
              onAction={
                trimmedQuery
                  ? onClearSearch
                  : () => onNavigate('content-library')
              }
            />
          )}
        </section>
      </div>

      {/* Recent Content Table (synced with Content Library) */}
      <section className="card" aria-labelledby="recent-content-title">
        <div className="card-header">
          <div className="card-title-group">
            <div className="card-title-row">
              <h2 id="recent-content-title" className="card-title">
                Recent Content
              </h2>
              <span className="count-pill">{visibleRecent.length}</span>
            </div>
            <p className="card-subtitle">
              Latest updates from your Content Library
            </p>
          </div>

          <div className="card-header-actions">
            <div
              className="segmented-control"
              role="group"
              aria-label="Filter recent content by status"
            >
              {RECENT_STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`segment-btn ${
                    recentStatus === status ? 'active' : ''
                  }`}
                  aria-pressed={recentStatus === status}
                  onClick={() => setRecentStatus(status)}
                >
                  {status}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="card-link-btn"
              onClick={() => onNavigate('content-library')}
            >
              View library
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        {visibleRecent.length > 0 ? (
          <div className="table-scroll">
            <table className="content-table">
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Type</th>
                  <th scope="col">Platform</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-right">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleRecent.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="table-title-cell">{item.title}</span>
                      {item.description && (
                        <span className="table-subtext line-clamp-1">
                          {item.description}
                        </span>
                      )}
                    </td>
                    <td>
                      <span className="type-pill">{item.contentType}</span>
                    </td>
                    <td>
                      <span className="platform-tag">{item.platform}</span>
                    </td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="text-right table-date">{item.relevantDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title={
              isLibraryEmpty
                ? 'Your Content Library is empty'
                : 'No matching recent content'
            }
            description={
              isLibraryEmpty
                ? 'Create your first content item in Content Library to populate your Overview dashboard.'
                : trimmedQuery
                  ? `No recent items match "${trimmedQuery}"${
                      recentStatus !== 'All' ? ` in "${recentStatus}"` : ''
                    }.`
                  : `No recent items with status "${recentStatus}".`
            }
            actionLabel={
              isLibraryEmpty
                ? 'Open Content Library'
                : trimmedQuery || recentStatus !== 'All'
                  ? 'Reset filters'
                  : undefined
            }
            onAction={
              isLibraryEmpty
                ? () => onNavigate('content-library')
                : trimmedQuery || recentStatus !== 'All'
                  ? handleResetFilters
                  : undefined
            }
          />
        )}
      </section>
    </div>
  );
}

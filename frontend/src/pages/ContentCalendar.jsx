import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  CalendarDays,
  Pencil,
  CheckCircle2,
  X,
  Info,
} from 'lucide-react';
import {
  CONTENT_PLATFORMS,
  CONTENT_STATUSES,
} from '../data/contentLibraryData';
import {
  WEEKDAY_LABELS,
  getTodayKey,
  formatMonthYear,
  formatFullDate,
  shiftMonth,
  buildMonthGrid,
  groupItemsByDate,
} from '../data/calendarUtils';
import StatusBadge from '../components/ui/StatusBadge';
import EmptyState from '../components/ui/EmptyState';
import ContentFormModal from '../components/ui/ContentFormModal';

const STATUS_DOT_CLASS = {
  Published: 'cal-status-published',
  Scheduled: 'cal-status-scheduled',
  'In Review': 'cal-status-in-review',
  Draft: 'cal-status-draft',
};

const MAX_VISIBLE_CHIPS = 2;

export default function ContentCalendar({ items, onCreateItem, onUpdateItem }) {
  const now = new Date();
  const [viewDate, setViewDate] = useState({
    year: now.getFullYear(),
    monthIndex: now.getMonth(),
  });
  const [selectedDateKey, setSelectedDateKey] = useState(() => getTodayKey());

  // Filters over shared Content Library items
  const [platformFilter, setPlatformFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Create / Edit modal (reuses existing ContentFormModal)
  const [formState, setFormState] = useState({
    open: false,
    mode: 'create',
    item: null,
    defaultValues: null,
  });

  // Transient confirmation notice
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);

  const hasActiveFilters = platformFilter !== 'All' || statusFilter !== 'All';

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (platformFilter !== 'All' && item.platform !== platformFilter) {
        return false;
      }
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      return true;
    });
  }, [items, platformFilter, statusFilter]);

  const { grouped, undatedOrInvalidCount } = useMemo(
    () => groupItemsByDate(filteredItems),
    [filteredItems]
  );

  const monthGrid = useMemo(
    () => buildMonthGrid(viewDate.year, viewDate.monthIndex),
    [viewDate.year, viewDate.monthIndex]
  );

  const monthPrefix = `${viewDate.year}-${String(
    viewDate.monthIndex + 1
  ).padStart(2, '0')}`;

  const itemsInVisibleMonth = useMemo(() => {
    return Object.entries(grouped).reduce((sum, [dateKey, list]) => {
      return dateKey.startsWith(monthPrefix) ? sum + list.length : sum;
    }, 0);
  }, [grouped, monthPrefix]);

  const selectedDateItems = grouped[selectedDateKey] || [];
  const monthLabel = formatMonthYear(viewDate.year, viewDate.monthIndex);

  const handlePrevMonth = () => {
    setViewDate((prev) => shiftMonth(prev.year, prev.monthIndex, -1));
  };

  const handleNextMonth = () => {
    setViewDate((prev) => shiftMonth(prev.year, prev.monthIndex, 1));
  };

  const handleToday = () => {
    const today = new Date();
    setViewDate({ year: today.getFullYear(), monthIndex: today.getMonth() });
    setSelectedDateKey(getTodayKey());
  };

  const handleSelectCell = (cell) => {
    setSelectedDateKey(cell.dateKey);
    if (!cell.isCurrentMonth) {
      const [y, m] = cell.dateKey.split('-').map(Number);
      setViewDate({ year: y, monthIndex: m - 1 });
    }
  };

  const handleOpenCreateForDate = (dateKey = selectedDateKey) => {
    setFormState({
      open: true,
      mode: 'create',
      item: null,
      defaultValues: {
        status: 'Scheduled',
        scheduledDate: dateKey,
      },
    });
  };

  const handleOpenEdit = (item) => {
    setFormState({
      open: true,
      mode: 'edit',
      item,
      defaultValues: null,
    });
  };

  const handleCloseForm = () => {
    setFormState({
      open: false,
      mode: 'create',
      item: null,
      defaultValues: null,
    });
  };

  const handleSaveContent = (values) => {
    if (formState.mode === 'edit' && formState.item) {
      onUpdateItem(formState.item.id, values);
      setFeedback(`Updated "${values.title.trim()}".`);
    } else {
      const created = onCreateItem(values);
      setFeedback(`Scheduled "${created.title}".`);
    }
    if (values.scheduledDate) {
      const [y, m] = values.scheduledDate.split('-').map(Number);
      if (!Number.isNaN(y) && !Number.isNaN(m)) {
        setSelectedDateKey(values.scheduledDate);
        setViewDate({ year: y, monthIndex: m - 1 });
      }
    }
    handleCloseForm();
  };

  const handleClearFilters = () => {
    setPlatformFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="calendar-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <div className="page-title-row">
            <h1 className="page-title">Content Calendar</h1>
            <span className="count-pill count-pill-lg">
              {itemsInVisibleMonth}{' '}
              {itemsInVisibleMonth === 1 ? 'item' : 'items'} in {monthLabel}
            </span>
          </div>
          <p className="page-subtitle">
            Schedule and manage Content Library items across a monthly view (localStorage synced).
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => handleOpenCreateForDate(selectedDateKey)}
        >
          <Plus size={16} aria-hidden="true" />
          Add Content
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className="notice-banner notice-success" role="status" aria-live="polite">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{feedback}</span>
          <button
            type="button"
            className="notice-dismiss-btn"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notice"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Calendar Navigation & Filter Toolbar */}
      <section className="card calendar-toolbar-card" aria-label="Calendar controls">
        <div className="calendar-toolbar">
          <div className="calendar-nav-group">
            <div className="calendar-nav-arrows" role="group" aria-label="Change month">
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={handlePrevMonth}
                aria-label="Previous month"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={handleNextMonth}
                aria-label="Next month"
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>

            <h2 className="calendar-month-label" aria-live="polite">
              {monthLabel}
            </h2>

            <button
              type="button"
              className="btn-secondary btn-compact"
              onClick={handleToday}
            >
              Today
            </button>
          </div>

          <div className="library-filters">
            <label htmlFor="cal-filter-platform" className="sr-only">
              Filter by platform
            </label>
            <select
              id="cal-filter-platform"
              className="filter-select"
              value={platformFilter}
              onChange={(event) => setPlatformFilter(event.target.value)}
            >
              <option value="All">All platforms</option>
              {CONTENT_PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>

            <label htmlFor="cal-filter-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="cal-filter-status"
              className="filter-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              {CONTENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn-secondary btn-compact"
                onClick={handleClearFilters}
              >
                <RotateCcw size={13} aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Status Legend & Undated Hint */}
        <div className="calendar-legend-bar">
          <div className="calendar-legend-items" aria-label="Status legend">
            {CONTENT_STATUSES.map((status) => (
              <span key={status} className="calendar-legend-item">
                <span
                  className={`cal-legend-dot ${STATUS_DOT_CLASS[status]}`}
                  aria-hidden="true"
                />
                {status}
              </span>
            ))}
          </div>

          {undatedOrInvalidCount > 0 && (
            <span className="calendar-undated-note">
              <Info size={13} aria-hidden="true" />
              {undatedOrInvalidCount}{' '}
              {undatedOrInvalidCount === 1 ? 'item has' : 'items have'} no valid
              scheduled date
            </span>
          )}
        </div>
      </section>

      {/* Main Split Layout: Calendar Grid + Selected Date Details */}
      <div className="calendar-layout">
        <section className="card calendar-grid-card" aria-label={`${monthLabel} calendar`}>
          <div className="calendar-weekdays" role="row">
            {WEEKDAY_LABELS.map((day) => (
              <div key={day} className="calendar-weekday" role="columnheader">
                {day}
              </div>
            ))}
          </div>

          <div className="calendar-grid" role="grid" aria-label={monthLabel}>
            {monthGrid.map((cell) => {
              const cellItems = grouped[cell.dateKey] || [];
              const isSelected = cell.dateKey === selectedDateKey;
              const overflowCount = cellItems.length - MAX_VISIBLE_CHIPS;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  role="gridcell"
                  data-date={cell.dateKey}
                  aria-selected={isSelected}
                  aria-label={`${formatFullDate(cell.dateKey)}${
                    cellItems.length > 0
                      ? `, ${cellItems.length} ${
                          cellItems.length === 1 ? 'item' : 'items'
                        }`
                      : ', no items'
                  }`}
                  className={[
                    'calendar-cell',
                    !cell.isCurrentMonth ? 'is-outside' : '',
                    cell.isToday ? 'is-today' : '',
                    isSelected ? 'is-selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleSelectCell(cell)}
                >
                  <div className="calendar-cell-top">
                    <span className="calendar-day-num">{cell.dayNumber}</span>
                    {cellItems.length > 0 && (
                      <span className="calendar-count-badge">
                        {cellItems.length}
                      </span>
                    )}
                  </div>

                  {/* Desktop/Tablet chips */}
                  <div className="calendar-cell-events">
                    {cellItems.slice(0, MAX_VISIBLE_CHIPS).map((item) => (
                      <span
                        key={item.id}
                        className={`cal-event-chip ${
                          STATUS_DOT_CLASS[item.status] || 'cal-status-draft'
                        }`}
                        title={`${item.title} (${item.platform} · ${item.status})`}
                      >
                        <span className="cal-event-chip-dot" aria-hidden="true" />
                        <span className="cal-event-chip-text">{item.title}</span>
                      </span>
                    ))}
                    {overflowCount > 0 && (
                      <span className="cal-more-label">
                        +{overflowCount} more
                      </span>
                    )}
                  </div>

                  {/* Compact mobile dots */}
                  {cellItems.length > 0 && (
                    <div className="calendar-cell-dots" aria-hidden="true">
                      {cellItems.slice(0, 4).map((item) => (
                        <span
                          key={item.id}
                          className={`cal-mobile-dot ${
                            STATUS_DOT_CLASS[item.status] || 'cal-status-draft'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Date Details Panel */}
        <section
          className="card calendar-details-card"
          aria-labelledby="selected-date-heading"
        >
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-title-row">
                <h2 id="selected-date-heading" className="card-title">
                  Selected Date
                </h2>
                <span className="count-pill">{selectedDateItems.length}</span>
              </div>
              <p className="card-subtitle">
                {formatFullDate(selectedDateKey)}
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary btn-compact"
              onClick={() => handleOpenCreateForDate(selectedDateKey)}
            >
              <Plus size={14} aria-hidden="true" />
              Add
            </button>
          </div>

          {selectedDateItems.length > 0 ? (
            <ul className="calendar-day-list">
              {selectedDateItems.map((item) => (
                <li key={item.id} className="calendar-day-item">
                  <div className="calendar-day-item-top">
                    <span className="calendar-day-item-title">{item.title}</span>
                    <StatusBadge status={item.status} />
                  </div>
                  {item.description && (
                    <p className="calendar-day-item-desc">{item.description}</p>
                  )}
                  <div className="calendar-day-item-footer">
                    <div className="upcoming-item-meta">
                      <span className="platform-tag">{item.platform}</span>
                      <span className="type-pill">{item.contentType}</span>
                    </div>
                    <button
                      type="button"
                      className="card-link-btn"
                      onClick={() => handleOpenEdit(item)}
                      aria-label={`Edit ${item.title}`}
                    >
                      <Pencil size={13} aria-hidden="true" />
                      Edit
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={CalendarDays}
              title={
                hasActiveFilters
                  ? 'No matching content on this date'
                  : 'No content scheduled'
              }
              description={
                hasActiveFilters
                  ? 'Try clearing your platform or status filters, or add a new Scheduled item for this date.'
                  : `Nothing is scheduled for ${formatFullDate(selectedDateKey)}.`
              }
              actionLabel={
                hasActiveFilters ? 'Clear filters' : 'Add Content for Date'
              }
              onAction={
                hasActiveFilters
                  ? handleClearFilters
                  : () => handleOpenCreateForDate(selectedDateKey)
              }
            />
          )}
        </section>
      </div>

      {/* Reusable Create / Edit Content Modal */}
      <ContentFormModal
        isOpen={formState.open}
        mode={formState.mode}
        initialItem={formState.item}
        defaultValues={formState.defaultValues}
        onSave={handleSaveContent}
        onClose={handleCloseForm}
      />
    </div>
  );
}

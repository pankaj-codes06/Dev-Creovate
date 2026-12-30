import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
  FolderOpen,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  CONTENT_TYPES,
  CONTENT_PLATFORMS,
  CONTENT_STATUSES,
} from '../data/contentLibraryData';
import { formatDisplayDate } from '../data/dashboardSelectors';
import StatusBadge from '../components/ui/StatusBadge';
import EmptyState from '../components/ui/EmptyState';
import ContentFormModal from '../components/ui/ContentFormModal';
import ConfirmDeleteModal from '../components/ui/ConfirmDeleteModal';

const SORT_OPTIONS = [
  { value: 'created-desc', label: 'Created (Newest)' },
  { value: 'created-asc', label: 'Created (Oldest)' },
  { value: 'scheduled-asc', label: 'Scheduled (Soonest)' },
  { value: 'scheduled-desc', label: 'Scheduled (Latest)' },
];

function compareScheduled(a, b, direction) {
  const hasA = Boolean(a.scheduledDate);
  const hasB = Boolean(b.scheduledDate);

  // Items without a scheduled date always sort to the end for clarity.
  if (!hasA && !hasB) return 0;
  if (!hasA) return 1;
  if (!hasB) return -1;

  return direction === 'asc'
    ? a.scheduledDate.localeCompare(b.scheduledDate)
    : b.scheduledDate.localeCompare(a.scheduledDate);
}

export default function ContentLibrary({
  items,
  onCreateItem,
  onUpdateItem,
  onDeleteItem,
  recoveredWarning,
  onDismissWarning,
}) {
  // Filters & sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('created-desc');

  // Modals
  const [formState, setFormState] = useState({
    open: false,
    mode: 'create',
    item: null,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Transient feedback notice
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    platformFilter !== 'All' ||
    statusFilter !== 'All' ||
    typeFilter !== 'All';

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = items.filter((item) => {
      if (query && !item.title.toLowerCase().includes(query)) return false;
      if (platformFilter !== 'All' && item.platform !== platformFilter) {
        return false;
      }
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (typeFilter !== 'All' && item.contentType !== typeFilter) return false;
      return true;
    });

    return [...matched].sort((a, b) => {
      switch (sortBy) {
        case 'created-asc':
          return a.createdAt.localeCompare(b.createdAt);
        case 'scheduled-asc':
          return compareScheduled(a, b, 'asc');
        case 'scheduled-desc':
          return compareScheduled(a, b, 'desc');
        case 'created-desc':
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [items, searchQuery, platformFilter, statusFilter, typeFilter, sortBy]);

  const handleOpenCreate = () => {
    setFormState({ open: true, mode: 'create', item: null });
  };

  const handleOpenEdit = (item) => {
    setFormState({ open: true, mode: 'edit', item });
  };

  const handleCloseForm = () => {
    setFormState({ open: false, mode: 'create', item: null });
  };

  const handleSaveContent = (values) => {
    if (formState.mode === 'edit' && formState.item) {
      onUpdateItem(formState.item.id, values);
      setFeedback(`Updated "${values.title.trim()}".`);
    } else {
      const created = onCreateItem(values);
      setFeedback(`Added "${created.title}" to your Content Library.`);
    }
    handleCloseForm();
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const removedTitle = deleteTarget.title;
    onDeleteItem(deleteTarget.id);
    setDeleteTarget(null);
    setFeedback(`Deleted "${removedTitle}".`);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPlatformFilter('All');
    setStatusFilter('All');
    setTypeFilter('All');
  };

  return (
    <div className="library-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="page-title-row">
            <h1 className="page-title">Content Library</h1>
            <span className="count-pill count-pill-lg" aria-label="Total content count">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <p className="page-subtitle">
            Create, organize, and track your content drafts locally (browser localStorage · demo).
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={handleOpenCreate}
        >
          <Plus size={16} aria-hidden="true" />
          Add Content
        </button>
      </div>

      {/* Recovery warning if malformed localStorage was encountered */}
      {recoveredWarning && (
        <div className="notice-banner notice-warning" role="alert">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Saved library data was unreadable or partially corrupted, so Creovate safely restored valid defaults.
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

      {/* Action feedback toast */}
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

      {/* Search, Filter & Sort Toolbar */}
      <section className="card library-toolbar-card" aria-label="Content library controls">
        <div className="library-toolbar">
          <div className="library-search-wrap">
            <label htmlFor="library-title-search" className="sr-only">
              Search content by title
            </label>
            <Search size={15} className="search-icon" aria-hidden="true" />
            <input
              id="library-title-search"
              type="search"
              className="library-search-input"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              autoComplete="off"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear title search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="library-filters">
            <label htmlFor="filter-platform" className="sr-only">
              Filter by platform
            </label>
            <select
              id="filter-platform"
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

            <label htmlFor="filter-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="filter-status"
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

            <label htmlFor="filter-type" className="sr-only">
              Filter by content type
            </label>
            <select
              id="filter-type"
              className="filter-select"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="All">All types</option>
              {CONTENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <label htmlFor="sort-content" className="sr-only">
              Sort content
            </label>
            <select
              id="sort-content"
              className="filter-select filter-select-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn-secondary btn-compact"
                onClick={handleResetFilters}
              >
                <RotateCcw size={13} aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Content List Table */}
      <section className="card" aria-labelledby="library-list-title">
        <div className="card-header">
          <div className="card-title-group">
            <div className="card-title-row">
              <h2 id="library-list-title" className="card-title">
                Saved Content
              </h2>
              <span className="count-pill">
                {hasActiveFilters
                  ? `${filteredItems.length} of ${items.length}`
                  : filteredItems.length}
              </span>
            </div>
            <p className="card-subtitle">
              Changes persist in your browser across page refreshes.
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="Your Content Library is empty"
            description="Create your first draft, reel idea, video outline, or scheduled post to start organizing your workflow."
            actionLabel="Add Content"
            onAction={handleOpenCreate}
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="No matching content found"
            description="No saved items match your current title search and filter selections."
            actionLabel="Reset filters"
            onAction={handleResetFilters}
          />
        ) : (
          <div className="table-scroll">
            <table className="content-table library-table">
              <thead>
                <tr>
                  <th scope="col">Title &amp; Details</th>
                  <th scope="col">Type</th>
                  <th scope="col">Platform</th>
                  <th scope="col">Status</th>
                  <th scope="col">Scheduled</th>
                  <th scope="col">Created</th>
                  <th scope="col" className="text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="table-title-cell">{item.title}</span>
                      {item.description && (
                        <span className="table-subtext line-clamp-1">
                          {item.description}
                        </span>
                      )}
                      {item.hashtags && (
                        <span className="hashtag-preview">{item.hashtags}</span>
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
                    <td className="table-date">
                      {formatDisplayDate(item.scheduledDate)}
                    </td>
                    <td className="table-date">
                      {formatDisplayDate(item.createdAt)}
                    </td>
                    <td className="text-right">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="row-action-btn"
                          onClick={() => handleOpenEdit(item)}
                          aria-label={`Edit ${item.title}`}
                          title="Edit"
                        >
                          <Pencil size={15} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="row-action-btn row-action-danger"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete ${item.title}`}
                          title="Delete"
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Create / Edit Modal */}
      <ContentFormModal
        isOpen={formState.open}
        mode={formState.mode}
        initialItem={formState.item}
        onSave={handleSaveContent}
        onClose={handleCloseForm}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        itemTitle={deleteTarget?.title || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

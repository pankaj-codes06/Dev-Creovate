/**
 * Pure dashboard calculation & projection helpers derived from Content Library items.
 * Kept separate from UI components and free of direct localStorage access.
 */

export function formatDisplayDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return '—';
  const trimmed = dateStr.trim();
  if (!trimmed) return '—';

  // Parse YYYY-MM-DD as local calendar date so timezone offsets don't shift days.
  const dateObj = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? new Date(`${trimmed}T00:00:00`)
    : new Date(trimmed);

  if (Number.isNaN(dateObj.getTime())) return '—';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dateObj);
}

function getTimestamp(item) {
  const raw = item.updatedAt || item.createdAt || '';
  const time = new Date(raw).getTime();
  return Number.isNaN(time) ? 0 : time;
}

export function isValidIsoDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

/**
 * Calculates the four core dynamic content KPIs from Content Library items.
 */
export function calculateDashboardStats(items = []) {
  const safeItems = Array.isArray(items) ? items : [];
  const total = safeItems.length;
  const published = safeItems.filter((item) => item.status === 'Published').length;
  const scheduled = safeItems.filter((item) => item.status === 'Scheduled').length;
  const draft = safeItems.filter((item) => item.status === 'Draft').length;
  const inReview = safeItems.filter((item) => item.status === 'In Review').length;

  const publishedShare =
    total > 0 ? `${Math.round((published / total) * 100)}% of library` : 'No items yet';

  return [
    {
      id: 'total-content',
      label: 'Total Content',
      value: String(total),
      context:
        inReview > 0
          ? `${inReview} in review`
          : total === 0
            ? 'Start by adding content'
            : 'Synced with Content Library',
      icon: 'layers',
    },
    {
      id: 'published-content',
      label: 'Published Content',
      value: String(published),
      context: publishedShare,
      icon: 'send',
    },
    {
      id: 'scheduled-content',
      label: 'Scheduled Content',
      value: String(scheduled),
      context:
        scheduled === 0 ? 'Nothing scheduled yet' : 'Ready in upcoming queue',
      icon: 'calendar-clock',
    },
    {
      id: 'draft-content',
      label: 'Draft Content',
      value: String(draft),
      context: draft === 0 ? 'All drafts moved forward' : 'In progress',
      icon: 'file-pen',
    },
  ];
}

/**
 * Returns the latest Content Library records ordered by most recently updated/created.
 */
export function selectRecentContent(items = [], limit = 6) {
  const safeItems = Array.isArray(items) ? items : [];

  return [...safeItems]
    .sort((a, b) => getTimestamp(b) - getTimestamp(a))
    .slice(0, limit)
    .map((item) => {
      const relevantRaw =
        item.status === 'Scheduled' && isValidIsoDate(item.scheduledDate)
          ? item.scheduledDate
          : item.updatedAt || item.createdAt;

      return {
        ...item,
        format: item.contentType,
        relevantDate: formatDisplayDate(relevantRaw),
      };
    });
}

/**
 * Returns ONLY Scheduled Content Library records ordered by nearest upcoming date.
 * Missing or invalid dates safely sort last.
 */
export function selectUpcomingContent(items = [], limit = 5) {
  const safeItems = Array.isArray(items) ? items : [];

  return safeItems
    .filter((item) => item.status === 'Scheduled')
    .sort((a, b) => {
      const validA = isValidIsoDate(a.scheduledDate);
      const validB = isValidIsoDate(b.scheduledDate);

      if (!validA && !validB) return 0;
      if (!validA) return 1;
      if (!validB) return -1;

      return a.scheduledDate.localeCompare(b.scheduledDate);
    })
    .slice(0, limit)
    .map((item) => ({
      ...item,
      format: item.contentType,
      scheduledLabel: isValidIsoDate(item.scheduledDate)
        ? formatDisplayDate(item.scheduledDate)
        : 'Date not set',
    }));
}

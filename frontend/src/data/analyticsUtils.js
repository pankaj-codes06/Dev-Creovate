/**
 * Pure local-timezone analytics helpers calculated solely from Content Library items.
 * Never fabricates views, likes, reach, engagement, or revenue from item counts.
 */

import {
  CONTENT_TYPES,
  CONTENT_PLATFORMS,
  CONTENT_STATUSES,
} from './contentLibraryData.js';
import { isValidIsoDate } from './dashboardSelectors.js';
import { toDateKey } from './calendarUtils.js';

export const ANALYTICS_RANGES = [
  { id: '7d', label: 'Last 7 days', days: 7 },
  { id: '30d', label: 'Last 30 days', days: 30 },
  { id: '90d', label: 'Last 90 days', days: 90 },
  { id: 'all', label: 'All time', days: null },
];

export const STATUS_COLORS = {
  Published: '#059669',
  Scheduled: '#8B5CF6',
  'In Review': '#D97706',
  Draft: '#64748B',
};

/**
 * Extracts a safe local YYYY-MM-DD key from either YYYY-MM-DD or an ISO timestamp.
 * Returns null for missing or invalid date values.
 */
export function toLocalDateKey(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return isValidIsoDate(trimmed) ? trimmed : null;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;
  return toDateKey(parsed);
}

function getMonthKey(dateKey) {
  return dateKey.slice(0, 7); // YYYY-MM
}

function formatMonthShort(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1));
}

/**
 * Filters items by creation date (falling back to scheduledDate if createdAt is invalid).
 * Uses local calendar boundaries to prevent UTC shifts.
 */
export function filterItemsByDateRange(items = [], rangeId = 'all') {
  const safeItems = Array.isArray(items) ? items : [];
  const rangeMeta = ANALYTICS_RANGES.find((r) => r.id === rangeId);

  if (!rangeMeta || !rangeMeta.days) {
    let invalidDateCount = 0;
    for (const item of safeItems) {
      if (!toLocalDateKey(item?.createdAt) && !toLocalDateKey(item?.scheduledDate)) {
        invalidDateCount += 1;
      }
    }
    return { filtered: safeItems, invalidDateCount };
  }

  const today = new Date();
  const cutoffDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - (rangeMeta.days - 1)
  );
  const cutoffKey = toDateKey(cutoffDate);

  const filtered = [];
  let invalidDateCount = 0;

  for (const item of safeItems) {
    const key =
      toLocalDateKey(item?.createdAt) || toLocalDateKey(item?.scheduledDate);
    if (!key) {
      invalidDateCount += 1;
      continue;
    }
    if (key >= cutoffKey) {
      filtered.push(item);
    }
  }

  return { filtered, invalidDateCount };
}

export function calculateStatusSummary(items = []) {
  const counts = {
    Draft: 0,
    'In Review': 0,
    Scheduled: 0,
    Published: 0,
  };

  for (const item of items) {
    if (Object.prototype.hasOwnProperty.call(counts, item?.status)) {
      counts[item.status] += 1;
    } else {
      counts.Draft += 1;
    }
  }

  const total = items.length;
  const distribution = CONTENT_STATUSES.map((status) => ({
    name: status,
    value: counts[status],
    color: STATUS_COLORS[status],
    percent: total > 0 ? Math.round((counts[status] / total) * 100) : 0,
  }));

  return {
    total,
    published: counts.Published,
    scheduled: counts.Scheduled,
    draft: counts.Draft,
    inReview: counts['In Review'],
    distribution,
  };
}

export function buildFieldDistribution(items = [], field, canonicalOrder = []) {
  const map = new Map();
  for (const label of canonicalOrder) {
    map.set(label, 0);
  }

  for (const item of items) {
    const val = item?.[field];
    const key = typeof val === 'string' && val.trim() ? val.trim() : 'Unspecified';
    map.set(key, (map.get(key) || 0) + 1);
  }

  const total = items.length;
  return Array.from(map.entries())
    .map(([name, value]) => ({
      name,
      value,
      percent: total > 0 ? Math.round((value / total) * 100) : 0,
    }))
    .filter((entry) => entry.value > 0)
    .sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
}

export function buildPlatformDistribution(items = []) {
  return buildFieldDistribution(items, 'platform', CONTENT_PLATFORMS);
}

export function buildTypeDistribution(items = []) {
  return buildFieldDistribution(items, 'contentType', CONTENT_TYPES);
}

/**
 * Builds chronological monthly buckets showing content created and published counts.
 * Published activity uses scheduledDate if valid, otherwise updatedAt/createdAt.
 */
export function buildMonthlyActivity(items = []) {
  const buckets = new Map();

  const ensureBucket = (monthKey) => {
    if (!buckets.has(monthKey)) {
      buckets.set(monthKey, {
        monthKey,
        label: formatMonthShort(monthKey),
        created: 0,
        published: 0,
      });
    }
    return buckets.get(monthKey);
  };

  for (const item of items) {
    const createdKey = toLocalDateKey(item?.createdAt);
    if (createdKey) {
      ensureBucket(getMonthKey(createdKey)).created += 1;
    }

    if (item?.status === 'Published') {
      const pubKey =
        toLocalDateKey(item?.scheduledDate) ||
        toLocalDateKey(item?.updatedAt) ||
        createdKey;
      if (pubKey) {
        ensureBucket(getMonthKey(pubKey)).published += 1;
      }
    }
  }

  return Array.from(buckets.values()).sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey)
  );
}

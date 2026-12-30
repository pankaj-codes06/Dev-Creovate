import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  toLocalDateKey,
  filterItemsByDateRange,
  calculateStatusSummary,
  buildPlatformDistribution,
  buildTypeDistribution,
  buildMonthlyActivity,
} from '../src/data/analyticsUtils.js';
import { toDateKey } from '../src/data/calendarUtils.js';

function localDaysAgo(days) {
  const now = new Date();
  return toDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - days));
}

describe('analyticsUtils.toLocalDateKey', () => {
  it('accepts valid YYYY-MM-DD dates and trims whitespace', () => {
    assert.equal(toLocalDateKey('2026-12-30'), '2026-12-30');
    assert.equal(toLocalDateKey('  2027-01-04  '), '2027-01-04');
  });

  it('converts ISO timestamps using local calendar date', () => {
    const sample = new Date(2026, 11, 26, 23, 30, 0);
    assert.equal(toLocalDateKey(sample.toISOString()), '2026-12-26');
  });

  it('returns null for missing, empty, non-string, or impossible dates', () => {
    assert.equal(toLocalDateKey(''), null);
    assert.equal(toLocalDateKey('   '), null);
    assert.equal(toLocalDateKey(null), null);
    assert.equal(toLocalDateKey(undefined), null);
    assert.equal(toLocalDateKey(20261230), null);
    assert.equal(toLocalDateKey('not-a-date'), null);
    assert.equal(toLocalDateKey('2026-02-31'), null);
  });
});

describe('analyticsUtils.filterItemsByDateRange', () => {
  const items = [
    { id: 'today', createdAt: `${localDaysAgo(0)}T09:00:00`, scheduledDate: '' },
    { id: 'day6', createdAt: `${localDaysAgo(6)}T09:00:00`, scheduledDate: '' },
    { id: 'day7', createdAt: `${localDaysAgo(7)}T09:00:00`, scheduledDate: '' },
    { id: 'day29', createdAt: `${localDaysAgo(29)}T09:00:00`, scheduledDate: '' },
    { id: 'day45', createdAt: `${localDaysAgo(45)}T09:00:00`, scheduledDate: '' },
    { id: 'fallback', createdAt: 'invalid', scheduledDate: localDaysAgo(2) },
    { id: 'broken', createdAt: 'nope', scheduledDate: 'bad' },
  ];

  it('returns all items for "all" and counts records with no valid date', () => {
    const result = filterItemsByDateRange(items, 'all');
    assert.equal(result.filtered.length, items.length);
    assert.equal(result.invalidDateCount, 1);
  });

  it('applies inclusive local calendar cutoff for Last 7 days', () => {
    const result = filterItemsByDateRange(items, '7d');
    assert.deepEqual(
      result.filtered.map((i) => i.id),
      ['today', 'day6', 'fallback']
    );
    assert.equal(result.invalidDateCount, 1);
  });

  it('filters accurately for Last 30 days and Last 90 days', () => {
    const r30 = filterItemsByDateRange(items, '30d');
    assert.equal(r30.filtered.length, 5);
    assert.equal(r30.invalidDateCount, 1);

    const r90 = filterItemsByDateRange(items, '90d');
    assert.equal(r90.filtered.length, 6);
    assert.equal(r90.invalidDateCount, 1);
  });

  it('handles empty or non-array inputs safely', () => {
    assert.deepEqual(filterItemsByDateRange([], '7d'), {
      filtered: [],
      invalidDateCount: 0,
    });
    assert.deepEqual(filterItemsByDateRange(null, '30d'), {
      filtered: [],
      invalidDateCount: 0,
    });
  });
});

describe('analyticsUtils.calculateStatusSummary', () => {
  it('computes exact KPI counts and percentages', () => {
    const summary = calculateStatusSummary([
      { status: 'Published' },
      { status: 'Published' },
      { status: 'Scheduled' },
      { status: 'In Review' },
      { status: 'Draft' },
      { status: 'UnknownStatus' }, // falls back to Draft
    ]);

    assert.equal(summary.total, 6);
    assert.equal(summary.published, 2);
    assert.equal(summary.scheduled, 1);
    assert.equal(summary.inReview, 1);
    assert.equal(summary.draft, 2);

    const byName = Object.fromEntries(summary.distribution.map((d) => [d.name, d]));
    assert.equal(byName.Published.percent, 33);
    assert.equal(byName.Draft.percent, 33);
    assert.equal(byName.Scheduled.percent, 17);
  });

  it('returns zeroed metrics for empty data', () => {
    const summary = calculateStatusSummary([]);
    assert.equal(summary.total, 0);
    assert.equal(summary.published, 0);
    assert.equal(summary.scheduled, 0);
    assert.equal(summary.draft, 0);
    assert.equal(summary.inReview, 0);
    assert.ok(summary.distribution.every((d) => d.value === 0 && d.percent === 0));
  });
});

describe('analyticsUtils distributions', () => {
  it('groups platforms and types descending, omitting zeroes and labeling missing values', () => {
    const sample = [
      { platform: 'YouTube', contentType: 'Video' },
      { platform: 'YouTube', contentType: 'Short' },
      { platform: 'Instagram', contentType: 'Video' },
      { platform: '', contentType: null },
    ];

    const platforms = buildPlatformDistribution(sample);
    assert.deepEqual(
      platforms.map((p) => [p.name, p.value, p.percent]),
      [
        ['YouTube', 2, 50],
        ['Instagram', 1, 25],
        ['Unspecified', 1, 25],
      ]
    );

    const types = buildTypeDistribution(sample);
    assert.deepEqual(
      types.map((t) => [t.name, t.value, t.percent]),
      [
        ['Video', 2, 50],
        ['Short', 1, 25],
        ['Unspecified', 1, 25],
      ]
    );
  });

  it('returns empty arrays for empty input', () => {
    assert.deepEqual(buildPlatformDistribution([]), []);
    assert.deepEqual(buildTypeDistribution([]), []);
  });
});

describe('analyticsUtils.buildMonthlyActivity', () => {
  it('groups created and published counts chronologically across years', () => {
    const sample = [
      {
        status: 'Published',
        createdAt: '2026-12-10T10:00:00',
        scheduledDate: '2027-01-03',
      },
      {
        status: 'Published',
        createdAt: '2026-12-12T10:00:00',
        scheduledDate: '',
        updatedAt: '2026-12-20T10:00:00',
      },
      {
        status: 'Draft',
        createdAt: '2026-12-15T10:00:00',
        scheduledDate: '',
      },
      {
        status: 'Draft',
        createdAt: 'invalid',
        scheduledDate: 'invalid',
      },
    ];

    const activity = buildMonthlyActivity(sample);
    assert.deepEqual(activity, [
      { monthKey: '2026-12', label: 'Dec 2026', created: 3, published: 1 },
      { monthKey: '2027-01', label: 'Jan 2027', created: 0, published: 1 },
    ]);
  });

  it('returns empty array for empty input', () => {
    assert.deepEqual(buildMonthlyActivity([]), []);
  });
});

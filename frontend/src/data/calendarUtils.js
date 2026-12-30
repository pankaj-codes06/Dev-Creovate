/**
 * Pure local-timezone calendar utilities for Creovate Content Calendar.
 * Always builds YYYY-MM-DD keys using local calendar parts to prevent UTC shifts.
 */

import { isValidIsoDate } from './dashboardSelectors.js';

export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayKey() {
  return toDateKey(new Date());
}

export function formatMonthYear(year, monthIndex) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthIndex, 1));
}

export function formatFullDate(dateKey) {
  if (!isValidIsoDate(dateKey)) return 'Select a date';
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day));
}

export function shiftMonth(year, monthIndex, delta) {
  const next = new Date(year, monthIndex + delta, 1);
  return { year: next.getFullYear(), monthIndex: next.getMonth() };
}

/**
 * Generates a 7-column Sun–Sat grid containing trailing previous-month days,
 * all days of the target month, and leading next-month days.
 */
export function buildMonthGrid(year, monthIndex) {
  const todayKey = getTodayKey();
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

  const cells = [];
  for (let i = 0; i < totalCells; i += 1) {
    const cellDate = new Date(year, monthIndex, 1 - startWeekday + i);
    const dateKey = toDateKey(cellDate);
    cells.push({
      dateKey,
      dayNumber: cellDate.getDate(),
      isCurrentMonth:
        cellDate.getFullYear() === year && cellDate.getMonth() === monthIndex,
      isToday: dateKey === todayKey,
    });
  }

  return cells;
}

/**
 * Groups items strictly by valid YYYY-MM-DD scheduledDate.
 * Missing or invalid dates are counted separately so the UI stays safe.
 */
export function groupItemsByDate(items = []) {
  const grouped = {};
  let undatedOrInvalidCount = 0;

  for (const item of items) {
    const raw = item?.scheduledDate;
    if (!isValidIsoDate(raw)) {
      undatedOrInvalidCount += 1;
      continue;
    }
    const key = raw.trim();
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(item);
  }

  return { grouped, undatedOrInvalidCount };
}

/**
 * localStorage persistence & pure validation/CRUD helpers for Content Library.
 * Separated from UI components so future API migration stays contained here.
 */

import {
  CONTENT_TYPES,
  CONTENT_PLATFORMS,
  CONTENT_STATUSES,
  INITIAL_CONTENT_LIBRARY,
} from './contentLibraryData';

export const STORAGE_KEY = 'creovate_content_library_v1';

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `cl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function isValidString(value) {
  return typeof value === 'string';
}

function sanitizeItem(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (!isValidString(raw.id) || !raw.id.trim()) return null;
  if (!isValidString(raw.title) || !raw.title.trim()) return null;

  const contentType = CONTENT_TYPES.includes(raw.contentType)
    ? raw.contentType
    : 'Post';
  const platform = CONTENT_PLATFORMS.includes(raw.platform)
    ? raw.platform
    : CONTENT_PLATFORMS[0];
  const status = CONTENT_STATUSES.includes(raw.status) ? raw.status : 'Draft';

  const nowIso = new Date().toISOString();

  return {
    id: raw.id.trim(),
    title: raw.title.trim(),
    description: isValidString(raw.description) ? raw.description : '',
    contentType,
    platform,
    caption: isValidString(raw.caption) ? raw.caption : '',
    hashtags: isValidString(raw.hashtags) ? raw.hashtags : '',
    status,
    scheduledDate: isValidString(raw.scheduledDate) ? raw.scheduledDate : '',
    createdAt: isValidString(raw.createdAt) ? raw.createdAt : nowIso,
    updatedAt: isValidString(raw.updatedAt) ? raw.updatedAt : nowIso,
  };
}

/**
 * Loads content items safely from localStorage.
 * Seeds INITIAL_CONTENT_LIBRARY only when no key is stored yet.
 * Never overwrites valid user-saved data (including an empty array []).
 */
export function loadContentItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
      saveContentItems(INITIAL_CONTENT_LIBRARY);
      return { items: INITIAL_CONTENT_LIBRARY, recoveredFromError: false };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: INITIAL_CONTENT_LIBRARY, recoveredFromError: true };
    }

    const sanitized = parsed.map(sanitizeItem).filter(Boolean);
    const hadCorruptEntry = sanitized.length !== parsed.length;

    return { items: sanitized, recoveredFromError: hadCorruptEntry };
  } catch {
    return { items: INITIAL_CONTENT_LIBRARY, recoveredFromError: true };
  }
}

export function saveContentItems(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function createContentItem(values) {
  const nowIso = new Date().toISOString();
  return {
    id: generateId(),
    title: values.title.trim(),
    description: (values.description || '').trim(),
    contentType: values.contentType,
    platform: values.platform,
    caption: (values.caption || '').trim(),
    hashtags: (values.hashtags || '').trim(),
    status: values.status,
    scheduledDate: (values.scheduledDate || '').trim(),
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function updateContentItem(existing, values) {
  return {
    ...existing,
    title: values.title.trim(),
    description: (values.description || '').trim(),
    contentType: values.contentType,
    platform: values.platform,
    caption: (values.caption || '').trim(),
    hashtags: (values.hashtags || '').trim(),
    status: values.status,
    scheduledDate: (values.scheduledDate || '').trim(),
    updatedAt: new Date().toISOString(),
  };
}

export function validateContentForm(values) {
  const errors = {};
  const title = (values.title || '').trim();
  const description = (values.description || '').trim();
  const caption = (values.caption || '').trim();
  const hashtags = (values.hashtags || '').trim();
  const scheduledDate = (values.scheduledDate || '').trim();

  if (!title) {
    errors.title = 'Content title is required.';
  } else if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  } else if (title.length > 140) {
    errors.title = 'Title must be 140 characters or fewer.';
  }

  if (description.length > 600) {
    errors.description = 'Description must be 600 characters or fewer.';
  }

  if (!CONTENT_TYPES.includes(values.contentType)) {
    errors.contentType = 'Select a valid content type.';
  }

  if (!CONTENT_PLATFORMS.includes(values.platform)) {
    errors.platform = 'Select a valid platform.';
  }

  if (!CONTENT_STATUSES.includes(values.status)) {
    errors.status = 'Select a valid status.';
  }

  if (values.status === 'Scheduled' && !scheduledDate) {
    errors.scheduledDate = 'Scheduled date is required for Scheduled content.';
  } else if (scheduledDate && !/^\d{4}-\d{2}-\d{2}$/.test(scheduledDate)) {
    errors.scheduledDate = 'Enter a valid date (YYYY-MM-DD).';
  }

  if (caption.length > 1000) {
    errors.caption = 'Caption must be 1000 characters or fewer.';
  }

  if (hashtags.length > 300) {
    errors.hashtags = 'Hashtags must be 300 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

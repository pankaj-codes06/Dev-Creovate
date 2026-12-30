import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CONTENT_TYPES,
  CONTENT_PLATFORMS,
  CONTENT_STATUSES,
} from '../../data/contentLibraryData';
import { validateContentForm } from '../../data/contentStorage';

const EMPTY_FORM = {
  title: '',
  description: '',
  contentType: 'Post',
  platform: 'YouTube',
  status: 'Draft',
  scheduledDate: '',
  caption: '',
  hashtags: '',
};

export default function ContentFormModal({
  isOpen,
  mode,
  initialItem,
  defaultValues,
  onSave,
  onClose,
}) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    if (mode === 'edit' && initialItem) {
      setValues({
        title: initialItem.title || '',
        description: initialItem.description || '',
        contentType: initialItem.contentType || 'Post',
        platform: initialItem.platform || 'YouTube',
        status: initialItem.status || 'Draft',
        scheduledDate: initialItem.scheduledDate || '',
        caption: initialItem.caption || '',
        hashtags: initialItem.hashtags || '',
      });
    } else {
      setValues({
        ...EMPTY_FORM,
        ...(defaultValues || {}),
      });
    }
    setErrors({});

    const focusTimer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);

    return () => clearTimeout(focusTimer);
  }, [isOpen, mode, initialItem, defaultValues]);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown, true);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateContentForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    onSave(values);
  };

  const isEdit = mode === 'edit';

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog modal-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="content-form-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="content-form-modal-title" className="modal-title">
              {isEdit ? 'Edit Content' : 'Add New Content'}
            </h2>
            <p className="modal-subtitle">
              Saved locally in your browser.
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-grid">
              {/* Title */}
              <div className="form-field form-field-full">
                <label htmlFor="cf-title" className="form-label">
                  Content title <span className="required-mark">*</span>
                </label>
                <input
                  ref={titleInputRef}
                  id="cf-title"
                  type="text"
                  className={`form-control ${errors.title ? 'has-error' : ''}`}
                  placeholder="e.g., 5 Editing Tips for Faster YouTube Uploads"
                  value={values.title}
                  onChange={handleChange('title')}
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? 'cf-title-error' : undefined}
                />
                {errors.title && (
                  <p id="cf-title-error" className="form-error" role="alert">
                    {errors.title}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="form-field form-field-full">
                <label htmlFor="cf-description" className="form-label">
                  Description
                </label>
                <textarea
                  id="cf-description"
                  rows={2}
                  className={`form-control form-textarea ${
                    errors.description ? 'has-error' : ''
                  }`}
                  placeholder="Brief outline, angle, or key notes for this piece..."
                  value={values.description}
                  onChange={handleChange('description')}
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                  <p className="form-error" role="alert">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Content Type */}
              <div className="form-field">
                <label htmlFor="cf-type" className="form-label">
                  Content type <span className="required-mark">*</span>
                </label>
                <select
                  id="cf-type"
                  className={`form-control ${
                    errors.contentType ? 'has-error' : ''
                  }`}
                  value={values.contentType}
                  onChange={handleChange('contentType')}
                >
                  {CONTENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.contentType && (
                  <p className="form-error" role="alert">
                    {errors.contentType}
                  </p>
                )}
              </div>

              {/* Platform */}
              <div className="form-field">
                <label htmlFor="cf-platform" className="form-label">
                  Platform <span className="required-mark">*</span>
                </label>
                <select
                  id="cf-platform"
                  className={`form-control ${
                    errors.platform ? 'has-error' : ''
                  }`}
                  value={values.platform}
                  onChange={handleChange('platform')}
                >
                  {CONTENT_PLATFORMS.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
                {errors.platform && (
                  <p className="form-error" role="alert">
                    {errors.platform}
                  </p>
                )}
              </div>

              {/* Status */}
              <div className="form-field">
                <label htmlFor="cf-status" className="form-label">
                  Status <span className="required-mark">*</span>
                </label>
                <select
                  id="cf-status"
                  className={`form-control ${errors.status ? 'has-error' : ''}`}
                  value={values.status}
                  onChange={handleChange('status')}
                >
                  {CONTENT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {errors.status && (
                  <p className="form-error" role="alert">
                    {errors.status}
                  </p>
                )}
              </div>

              {/* Scheduled Date */}
              <div className="form-field">
                <label htmlFor="cf-date" className="form-label">
                  Scheduled date
                  {values.status === 'Scheduled' && (
                    <span className="required-mark"> *</span>
                  )}
                </label>
                <input
                  id="cf-date"
                  type="date"
                  className={`form-control ${
                    errors.scheduledDate ? 'has-error' : ''
                  }`}
                  value={values.scheduledDate}
                  onChange={handleChange('scheduledDate')}
                  aria-invalid={Boolean(errors.scheduledDate)}
                  aria-describedby={
                    errors.scheduledDate ? 'cf-date-error' : undefined
                  }
                />
                {errors.scheduledDate && (
                  <p id="cf-date-error" className="form-error" role="alert">
                    {errors.scheduledDate}
                  </p>
                )}
              </div>

              {/* Caption */}
              <div className="form-field form-field-full">
                <label htmlFor="cf-caption" className="form-label">
                  Caption
                </label>
                <textarea
                  id="cf-caption"
                  rows={2}
                  className={`form-control form-textarea ${
                    errors.caption ? 'has-error' : ''
                  }`}
                  placeholder="Write the post caption or hook copy..."
                  value={values.caption}
                  onChange={handleChange('caption')}
                  aria-invalid={Boolean(errors.caption)}
                />
                {errors.caption && (
                  <p className="form-error" role="alert">
                    {errors.caption}
                  </p>
                )}
              </div>

              {/* Hashtags */}
              <div className="form-field form-field-full">
                <label htmlFor="cf-hashtags" className="form-label">
                  Hashtags
                </label>
                <input
                  id="cf-hashtags"
                  type="text"
                  className={`form-control ${
                    errors.hashtags ? 'has-error' : ''
                  }`}
                  placeholder="#CreatorEconomy #VideoTips #Workflow"
                  value={values.hashtags}
                  onChange={handleChange('hashtags')}
                  aria-invalid={Boolean(errors.hashtags)}
                />
                {errors.hashtags && (
                  <p className="form-error" role="alert">
                    {errors.hashtags}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEdit ? 'Save changes' : 'Create content'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

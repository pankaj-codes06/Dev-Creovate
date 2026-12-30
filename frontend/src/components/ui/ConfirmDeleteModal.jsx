import React, { useEffect, useRef } from 'react';
import { Trash2, X } from 'lucide-react';

export default function ConfirmDeleteModal({
  isOpen,
  itemTitle,
  onConfirm,
  onCancel,
}) {
  const cancelBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      cancelBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown, true);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="modal-dialog modal-sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-title"
        aria-describedby="delete-confirm-desc"
      >
        <div className="modal-header">
          <div className="delete-title-group">
            <span className="delete-icon-wrap" aria-hidden="true">
              <Trash2 size={17} />
            </span>
            <h2 id="delete-confirm-title" className="modal-title">
              Delete content?
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p id="delete-confirm-desc" className="delete-confirm-text">
            Are you sure you want to delete{' '}
            <strong>&ldquo;{itemTitle}&rdquo;</strong>? This removes it from
            your browser&apos;s saved Content Library and cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            ref={cancelBtnRef}
            type="button"
            className="btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            Delete content
          </button>
        </div>
      </div>
    </div>
  );
}

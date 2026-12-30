import React from 'react';

const STATUS_CLASS_MAP = {
  Published: 'status-published',
  Scheduled: 'status-scheduled',
  'In Review': 'status-in-review',
  Draft: 'status-draft',
};

export default function StatusBadge({ status }) {
  const variant = STATUS_CLASS_MAP[status] || 'status-draft';
  return <span className={`status-badge ${variant}`}>{status}</span>;
}

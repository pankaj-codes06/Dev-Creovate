import React from 'react';
import { Layers, Send, CalendarClock, FilePenLine, Wallet } from 'lucide-react';

const ICON_MAP = {
  layers: Layers,
  send: Send,
  'calendar-clock': CalendarClock,
  'file-pen': FilePenLine,
  wallet: Wallet,
};

export default function StatCard({ label, value, delta, context, icon }) {
  const Icon = ICON_MAP[icon] || Layers;

  return (
    <article className="stat-card">
      <div className="stat-card-header">
        <span className="stat-label">{label}</span>
        <span className="stat-icon-wrap" aria-hidden="true">
          <Icon size={17} strokeWidth={1.9} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-footer">
        {delta && <span className="stat-delta">{delta}</span>}
        <span className="stat-context">{context}</span>
      </div>
    </article>
  );
}

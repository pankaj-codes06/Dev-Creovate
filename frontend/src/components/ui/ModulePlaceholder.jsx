import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function ModulePlaceholder({
  icon: Icon,
  title,
  description,
  features,
  onBackToOverview,
}) {
  return (
    <div className="placeholder-wrapper">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">Creovate · Day 1 Foundation</p>
        </div>
      </div>

      <section className="placeholder-card" aria-label={`${title} planned module`}>
        <span className="placeholder-badge">
          <span className="demo-chip-dot" aria-hidden="true" />
          Planned Module · In Progress
        </span>

        {Icon && (
          <div className="placeholder-icon-wrap" aria-hidden="true">
            <Icon size={22} strokeWidth={1.9} />
          </div>
        )}

        <h2 className="placeholder-title">{title} is coming next</h2>
        <p className="placeholder-description">{description}</p>

        <p className="placeholder-section-label">Planned capabilities</p>
        <ul className="placeholder-features">
          {features.map((feature) => (
            <li key={feature} className="placeholder-feature-item">
              <span className="placeholder-feature-dot" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="placeholder-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={onBackToOverview}
          >
            <ArrowLeft size={15} />
            Back to Overview
          </button>
        </div>
      </section>
    </div>
  );
}

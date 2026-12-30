import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  FolderOpen,
  CalendarDays,
  BarChart3,
  Handshake,
  Wallet,
  Settings,
  X,
} from 'lucide-react';
import creovateLogo from '../../assets/creovate-logo.svg';

export const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'ai-studio', label: 'AI Studio', icon: Sparkles },
      { id: 'content-library', label: 'Content Library', icon: FolderOpen },
      { id: 'content-calendar', label: 'Content Calendar', icon: CalendarDays },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Business',
    items: [
      { id: 'collaborations', label: 'Brand Collaborations', icon: Handshake },
      { id: 'revenue', label: 'Revenue Manager', icon: Wallet },
    ],
  },
  {
    label: 'System',
    items: [{ id: 'settings', label: 'Settings', icon: Settings }],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  const handleSelect = (pageId) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        className={`sidebar ${isOpen ? 'open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar-header">
          <button
            type="button"
            className="brand"
            onClick={() => handleSelect('overview')}
            aria-label="Creovate — Go to Overview"
          >
            <img
              src={creovateLogo}
              alt=""
              className="brand-logo"
              width="32"
              height="32"
            />
            <span className="brand-text">
              <span className="brand-name">Creovate</span>
              <span className="brand-tagline-mini">Creator OS</span>
            </span>
          </button>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Workspace sections">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="sidebar-group-label">{group.label}</div>
              <ul className="nav-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handleSelect(item.id)}
                      >
                        <Icon
                          size={18}
                          strokeWidth={isActive ? 2.1 : 1.85}
                          className="nav-item-icon"
                          aria-hidden="true"
                        />
                        <span className="nav-item-label">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="workspace-pill">
            <div className="workspace-pill-top">
              <span className="workspace-pill-title">Local Workspace</span>
              <span className="workspace-pill-badge">Demo</span>
            </div>
            <p className="workspace-pill-sub">
              Your creativity. One command center.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  Menu,
  Search,
  X,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../../data/dashboardData';
import StatusBadge from '../ui/StatusBadge';

export default function Topbar({
  activePage,
  searchQuery,
  onSearchChange,
  searchResults,
  notifications,
  onMarkAllRead,
  onToggleNotificationRead,
  onOpenSidebar,
  onNavigate,
}) {
  const [openMenu, setOpenMenu] = useState(null); // 'notifications' | 'profile' | null
  const [searchFocused, setSearchFocused] = useState(false);

  const searchInputRef = useRef(null);
  const searchWrapperRef = useRef(null);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((item) => item.unread).length;
  const trimmedQuery = searchQuery.trim();
  const showSearchDropdown =
    searchFocused && trimmedQuery.length > 0 && activePage !== 'overview';

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === 'Escape') {
        setOpenMenu(null);
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };

    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target) &&
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
      }

      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target)
      ) {
        setSearchFocused(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const handleSelectSearchResult = () => {
    setSearchFocused(false);
    onNavigate('overview');
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </button>

        <div className="search-wrapper" ref={searchWrapperRef}>
          <label htmlFor="global-content-search" className="sr-only">
            Search content
          </label>
          <Search
            size={16}
            className="search-icon"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="global-content-search"
            type="search"
            className="search-input"
            placeholder="Search content, platforms, or status..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            onFocus={() => setSearchFocused(true)}
            autoComplete="off"
          />
          {trimmedQuery ? (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => {
                onSearchChange('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="search-kbd" aria-hidden="true">
              ⌘K
            </kbd>
          )}

          {showSearchDropdown && (
            <div
              className="search-results-popover"
              role="region"
              aria-label="Search results"
            >
              <div className="search-results-header">
                <span>Content matches</span>
                <span>{searchResults.length}</span>
              </div>
              {searchResults.length > 0 ? (
                <ul className="search-results-list">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="search-result-item"
                        onClick={handleSelectSearchResult}
                      >
                        <div>
                          <span className="search-result-title">{item.title}</span>
                          <span className="search-result-meta">
                            {item.platform} · {item.format}
                          </span>
                        </div>
                        <StatusBadge status={item.status} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="search-empty-inline">
                  No demo content matches &ldquo;{trimmedQuery}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="topbar-right">
        {/* Notifications */}
        <div className="popover-anchor" ref={notificationsRef}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => toggleMenu('notifications')}
            aria-label={`Notifications${
              unreadCount > 0 ? ` (${unreadCount} unread)` : ''
            }`}
            aria-expanded={openMenu === 'notifications'}
            aria-haspopup="true"
          >
            <Bell size={19} strokeWidth={1.9} />
            {unreadCount > 0 && (
              <span className="notification-dot" aria-hidden="true" />
            )}
          </button>

          {openMenu === 'notifications' && (
            <div
              className="dropdown-menu notifications-menu"
              role="dialog"
              aria-label="Notifications"
            >
              <div className="dropdown-header">
                <div className="dropdown-title-group">
                  <span className="dropdown-title">Notifications</span>
                  <span className="count-pill">
                    {unreadCount > 0 ? `${unreadCount} unread` : 'All read'}
                  </span>
                </div>
                <button
                  type="button"
                  className="dropdown-action-link"
                  onClick={onMarkAllRead}
                  disabled={unreadCount === 0}
                >
                  Mark all read
                </button>
              </div>
              <ul className="notification-list">
                {notifications.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`notification-item ${item.unread ? 'unread' : ''}`}
                      onClick={() => onToggleNotificationRead(item.id)}
                      title={
                        item.unread
                          ? 'Click to mark as read'
                          : 'Click to mark as unread'
                      }
                    >
                      {item.unread ? (
                        <span
                          className="notification-unread-dot"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="notification-read-spacer"
                          aria-hidden="true"
                        />
                      )}
                      <div className="notification-body">
                        <p className="notification-title">{item.title}</p>
                        <span className="notification-time">{item.time}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="dropdown-footer-note">
                Demo preview — live alerts are not connected yet.
              </div>
            </div>
          )}
        </div>

        {/* Profile menu */}
        <div className="popover-anchor" ref={profileRef}>
          <button
            type="button"
            className="profile-btn"
            onClick={() => toggleMenu('profile')}
            aria-expanded={openMenu === 'profile'}
            aria-haspopup="menu"
            aria-label="Account menu"
          >
            <span className="avatar" aria-hidden="true">
              {CREATOR_PROFILE.initials}
            </span>
            <span className="profile-meta">
              <span className="profile-name">{CREATOR_PROFILE.name}</span>
              <span className="profile-role">{CREATOR_PROFILE.role}</span>
            </span>
            <ChevronDown
              size={15}
              className="profile-chevron"
              aria-hidden="true"
            />
          </button>

          {openMenu === 'profile' && (
            <div className="dropdown-menu" role="menu" aria-label="Profile options">
              <div className="profile-dropdown-header">
                <div className="profile-dropdown-top">
                  <p className="profile-dropdown-name">{CREATOR_PROFILE.name}</p>
                  <span className="count-pill">Demo</span>
                </div>
                <p className="profile-dropdown-email">{CREATOR_PROFILE.email}</p>
              </div>
              <div className="dropdown-items">
                <button
                  type="button"
                  role="menuitem"
                  className="dropdown-item"
                  onClick={() => {
                    onNavigate('settings');
                    setOpenMenu(null);
                  }}
                >
                  <User
                    size={16}
                    className="dropdown-item-icon"
                    aria-hidden="true"
                  />
                  Profile &amp; Workspace
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="dropdown-item"
                  onClick={() => {
                    onNavigate('settings');
                    setOpenMenu(null);
                  }}
                >
                  <Settings
                    size={16}
                    className="dropdown-item-icon"
                    aria-hidden="true"
                  />
                  Settings
                </button>
                <div className="dropdown-divider" role="separator" />
                <button
                  type="button"
                  role="menuitem"
                  className="dropdown-item dropdown-item-muted"
                  disabled
                  title="Authentication is not enabled in this demo"
                >
                  <LogOut size={16} aria-hidden="true" />
                  Sign out (Auth coming soon)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

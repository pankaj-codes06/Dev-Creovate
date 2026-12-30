import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  searchResults,
  notifications,
  onMarkAllRead,
  onToggleNotificationRead,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-main">
        <Topbar
          activePage={activePage}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          searchResults={searchResults}
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
          onToggleNotificationRead={onToggleNotificationRead}
          onOpenSidebar={() => setSidebarOpen(true)}
          onNavigate={onNavigate}
        />

        <main className="page-content" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import { ALL_NAV_ITEMS } from './components/layout/Sidebar';
import ModulePlaceholder from './components/ui/ModulePlaceholder';
import Dashboard from './pages/Dashboard';
import ContentLibrary from './pages/ContentLibrary';
import ContentCalendar from './pages/ContentCalendar';
import Analytics from './pages/Analytics';
import {
  DEMO_NOTIFICATIONS,
  MODULE_PLACEHOLDERS,
} from './data/dashboardData';
import {
  loadContentItems,
  saveContentItems,
  createContentItem,
  updateContentItem,
} from './data/contentStorage';
import {
  calculateDashboardStats,
  selectRecentContent,
  selectUpcomingContent,
} from './data/dashboardSelectors';

function matchesQuery(item, query) {
  if (!query) return true;
  const hay = [
    item.title,
    item.platform,
    item.contentType || item.format,
    item.status,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return hay.includes(query);
}

export default function App() {
  const [activePage, setActivePage] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);

  // Single source of truth for Content Library & Overview, persisted via contentStorage.js
  const [initialLibrary] = useState(() => loadContentItems());
  const [contentItems, setContentItems] = useState(initialLibrary.items);
  const [storageWarning, setStorageWarning] = useState(
    initialLibrary.recoveredFromError
  );

  useEffect(() => {
    saveContentItems(contentItems);
  }, [contentItems]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Dashboard metrics always reflect the full saved Content Library
  const dashboardStats = useMemo(
    () => calculateDashboardStats(contentItems),
    [contentItems]
  );

  const filteredItems = useMemo(
    () => contentItems.filter((item) => matchesQuery(item, normalizedQuery)),
    [contentItems, normalizedQuery]
  );

  const recentContent = useMemo(
    () => selectRecentContent(filteredItems, 6),
    [filteredItems]
  );

  const upcomingContent = useMemo(
    () => selectUpcomingContent(filteredItems, 5),
    [filteredItems]
  );

  const handleCreateContent = (values) => {
    const created = createContentItem(values);
    setContentItems((prev) => [created, ...prev]);
    return created;
  };

  const handleUpdateContent = (id, values) => {
    setContentItems((prev) =>
      prev.map((item) =>
        item.id === id ? updateContentItem(item, values) : item
      )
    );
  };

  const handleDeleteContent = (id) => {
    setContentItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const handleToggleNotificationRead = (notificationId) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notificationId ? { ...item, unread: !item.unread } : item
      )
    );
  };

  const renderPage = () => {
    if (activePage === 'overview') {
      return (
        <Dashboard
          stats={dashboardStats}
          totalLibraryCount={contentItems.length}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          recentContent={recentContent}
          upcomingContent={upcomingContent}
          storageWarning={storageWarning}
          onDismissWarning={() => setStorageWarning(false)}
          onNavigate={setActivePage}
        />
      );
    }

    if (activePage === 'content-library') {
      return (
        <ContentLibrary
          items={contentItems}
          onCreateItem={handleCreateContent}
          onUpdateItem={handleUpdateContent}
          onDeleteItem={handleDeleteContent}
          recoveredWarning={storageWarning}
          onDismissWarning={() => setStorageWarning(false)}
        />
      );
    }

    if (activePage === 'content-calendar') {
      return (
        <ContentCalendar
          items={contentItems}
          onCreateItem={handleCreateContent}
          onUpdateItem={handleUpdateContent}
        />
      );
    }

    if (activePage === 'analytics') {
      return (
        <Analytics
          items={contentItems}
          onNavigate={setActivePage}
        />
      );
    }

    const placeholder = MODULE_PLACEHOLDERS[activePage];
    const navMeta = ALL_NAV_ITEMS.find((item) => item.id === activePage);

    return (
      <ModulePlaceholder
        icon={navMeta?.icon}
        title={placeholder?.title || navMeta?.label || 'Module'}
        description={
          placeholder?.description ||
          'This module is planned for an upcoming iteration of Creovate.'
        }
        features={placeholder?.features || []}
        onBackToOverview={() => setActivePage('overview')}
      />
    );
  };

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchResults={filteredItems.slice(0, 6).map((item) => ({
        ...item,
        format: item.contentType,
      }))}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      onToggleNotificationRead={handleToggleNotificationRead}
    >
      {renderPage()}
    </MainLayout>
  );
}

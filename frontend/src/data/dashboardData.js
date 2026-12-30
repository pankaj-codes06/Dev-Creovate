/**
 * Static demo-only fixtures for Creovate.
 * Content KPIs, Recent Content, and Upcoming Content are now derived from the
 * shared Content Library stored in localStorage (see contentStorage.js &
 * dashboardSelectors.js). Only non-content demo previews remain here.
 */

export const CREATOR_PROFILE = {
  name: 'Maya Patel',
  firstName: 'Maya',
  role: 'Creator Workspace',
  email: 'maya@creovate.demo',
  initials: 'MP',
};

/**
 * Sample-only revenue KPI — NOT calculated from Content Library records.
 */
export const DEMO_REVENUE_KPI = {
  label: 'Total Revenue',
  value: '$4,850',
  delta: '+18.4%',
  note: 'Demo data only — not calculated from content records.',
};

export const ANALYTICS_SERIES = {
  '7d': [
    { label: 'Mon', views: 11200, engagement: 6.4 },
    { label: 'Tue', views: 14800, engagement: 6.9 },
    { label: 'Wed', views: 13400, engagement: 6.2 },
    { label: 'Thu', views: 18900, engagement: 7.4 },
    { label: 'Fri', views: 17100, engagement: 7.0 },
    { label: 'Sat', views: 21500, engagement: 7.6 },
    { label: 'Sun', views: 19300, engagement: 7.1 },
  ],
  '30d': [
    { label: 'Wk 1', views: 78400, engagement: 6.1 },
    { label: 'Wk 2', views: 94200, engagement: 6.5 },
    { label: 'Wk 3', views: 112600, engagement: 7.1 },
    { label: 'Wk 4', views: 127400, engagement: 7.4 },
  ],
};

export const DEMO_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Demo reminder: "2027 Creator Gear Stack" is slated for Dec 26.',
    time: '12 min ago',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Sample draft "Year-End Brand Pitch Deck" is ready for review.',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'n-3',
    title: 'Weekly overview snapshot updated with sample demo figures.',
    time: 'Yesterday',
    unread: false,
  },
];

export const MODULE_PLACEHOLDERS = {
  'ai-studio': {
    title: 'AI Studio',
    description:
      'A focused creative workspace for brainstorming hooks, drafting scripts, and repurposing long-form pieces across channels.',
    features: [
      'Prompt-guided script & outline drafts',
      'Repurpose one idea for multiple platforms',
      'Brand voice presets & tone controls',
      'Saved idea bank connected to your library',
    ],
  },
  'content-library': {
    title: 'Content Library',
    description:
      'Your searchable repository for every script, thumbnail, caption, draft, and published asset across every channel.',
    features: [
      'Unified grid and table asset views',
      'Filter by platform, format, and status',
      'Version history for scripts and captions',
      'Reusable tags and campaign folders',
    ],
  },
  'content-calendar': {
    title: 'Content Calendar',
    description:
      'Plan upcoming releases across platforms with a clear monthly and weekly publishing schedule.',
    features: [
      'Monthly, weekly, and queue layouts',
      'Color-coded channel & campaign tags',
      'Drag-to-reschedule publishing slots',
      'Review deadlines and sponsor checkpoints',
    ],
  },
  analytics: {
    title: 'Analytics',
    description:
      'Cross-platform performance insights to understand what resonates, track growth trends, and guide future content.',
    features: [
      'Channel comparison and trend breakdowns',
      'Top-performing formats and posting windows',
      'Audience retention and engagement summaries',
      'Exportable sponsor performance snapshots',
    ],
  },
  collaborations: {
    title: 'Brand Collaborations',
    description:
      'Manage sponsorships from initial outreach and creative briefs through deliverable approvals and live links.',
    features: [
      'Deal pipeline from pitch to signed',
      'Deliverable checklists and due dates',
      'Brand contact directory and briefs',
      'Approval notes and revision tracking',
    ],
  },
  revenue: {
    title: 'Revenue Manager',
    description:
      'Track sponsorship income, affiliate payouts, digital product sales, and pending invoices in one clear ledger.',
    features: [
      'Income breakdown by revenue stream',
      'Invoice status and payment reminders',
      'Monthly earnings forecast overview',
      'Clean summaries for quarterly planning',
    ],
  },
  settings: {
    title: 'Settings',
    description:
      'Configure your Creovate workspace, profile details, notification preferences, and connected channel settings.',
    features: [
      'Creator profile and brand defaults',
      'Notification and digest preferences',
      'Workspace theme and display options',
      'Future account and channel connections',
    ],
  },
};

/**
 * Constants and initial demo seed records for Creovate's Content Library.
 * Stored in localStorage only when no saved library exists yet.
 */

export const CONTENT_TYPES = [
  'Post',
  'Reel',
  'Video',
  'Story',
  'Article',
  'Short',
];

export const CONTENT_PLATFORMS = [
  'YouTube',
  'Instagram',
  'TikTok',
  'LinkedIn',
  'X',
  'Substack',
];

export const CONTENT_STATUSES = [
  'Draft',
  'In Review',
  'Scheduled',
  'Published',
];

export const INITIAL_CONTENT_LIBRARY = [
  {
    id: 'cl-seed-1',
    title: 'Desk Setup Tour: Minimalist Creator Workflow',
    description:
      'Walkthrough of lighting, audio chain, and camera presets for a compact desk studio.',
    contentType: 'Video',
    platform: 'YouTube',
    caption:
      'A calm desk setup keeps filming effortless. Here is every piece I actually use daily.',
    hashtags: '#CreatorSetup #YouTubeStudio #MinimalDesk',
    status: 'Published',
    scheduledDate: '2026-12-21',
    createdAt: '2026-12-10T09:30:00.000Z',
    updatedAt: '2026-12-21T14:00:00.000Z',
  },
  {
    id: 'cl-seed-2',
    title: '5 Lighting Mistakes Ruining Talking-Head Reels',
    description:
      'Quick side-by-side fixes for harsh shadows, mixed color temperature, and flat key light.',
    contentType: 'Reel',
    platform: 'Instagram',
    caption:
      'Good lighting beats a pricier camera every time. Save this checklist before your next shoot.',
    hashtags: '#ReelsTips #CreatorLighting #Filmmaking',
    status: 'Published',
    scheduledDate: '2026-12-19',
    createdAt: '2026-12-12T11:15:00.000Z',
    updatedAt: '2026-12-19T16:45:00.000Z',
  },
  {
    id: 'cl-seed-3',
    title: '2027 Creator Gear Stack — Honest Upgrade Guide',
    description:
      'Comparing what is genuinely worth upgrading versus keeping for another year.',
    contentType: 'Video',
    platform: 'YouTube',
    caption:
      'Skip unnecessary upgrades in 2027. Here is what actually improved my workflow.',
    hashtags: '#CreatorGear #VideoProduction #TechReview',
    status: 'Scheduled',
    scheduledDate: '2027-01-04',
    createdAt: '2026-12-20T08:00:00.000Z',
    updatedAt: '2026-12-27T10:20:00.000Z',
  },
  {
    id: 'cl-seed-4',
    title: 'Turning One Script Into Five Social Formats',
    description:
      'Step-by-step repurposing framework from long-form video to carousel, short, and thread.',
    contentType: 'Post',
    platform: 'LinkedIn',
    caption:
      'Stop writing from scratch for every channel. Start with one strong anchor piece.',
    hashtags: '#ContentStrategy #CreatorEconomy #Repurposing',
    status: 'Scheduled',
    scheduledDate: '2027-01-02',
    createdAt: '2026-12-22T13:10:00.000Z',
    updatedAt: '2026-12-26T09:05:00.000Z',
  },
  {
    id: 'cl-seed-5',
    title: 'Year-End Brand Pitch Deck Breakdown',
    description:
      'Annotated newsletter breaking down structure, deliverables table, and pricing tiers.',
    contentType: 'Article',
    platform: 'Substack',
    caption:
      'Inside the exact pitch deck structure I use when replying to sponsorship inquiries.',
    hashtags: '#BrandDeals #Newsletter #CreatorBusiness',
    status: 'In Review',
    scheduledDate: '2026-12-30',
    createdAt: '2026-12-15T15:00:00.000Z',
    updatedAt: '2026-12-24T17:30:00.000Z',
  },
  {
    id: 'cl-seed-6',
    title: '60-Second Editing Shortcut You Need to Try',
    description:
      'Fast vertical tip demonstrating ripple trim and audio ducking presets.',
    contentType: 'Short',
    platform: 'TikTok',
    caption:
      'This shortcut saves me 20 minutes on every single rough cut.',
    hashtags: '#EditingTips #ShortForm #CreatorWorkflow',
    status: 'Draft',
    scheduledDate: '',
    createdAt: '2026-12-26T18:00:00.000Z',
    updatedAt: '2026-12-26T18:00:00.000Z',
  },
];

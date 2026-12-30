# Entity Relationship Diagram (ERD)

> Status: **Conceptual / logical design (`TBD` — no production database or backend exists yet).**
> Current frontend persistence uses a single flat browser `localStorage` record (`creovate_content_library_v1`) described in [ARCHITECTURE.md](ARCHITECTURE.md). All other entities below represent the proposed relational model for future backend milestones aligned with [REQUIREMENTS.md](REQUIREMENTS.md).

## 1. ERD overview

This ERD maps Creovate's current **Content Library** data model and its planned modules (**Identity & Workspaces**, **Social Accounts**, **Notifications**, **Analytics Snapshots**, **Brand Collaborations**, **Revenue Manager**, and **AI Studio**) into **17 normalized, database-agnostic entities**.

Design goals:
- **Direct continuity:** `CONTENT_ITEM` matches the fields already persisted by `frontend/src/data/contentStorage.js`.
- **No unnecessary bloat:** Only entities justified by `FR-001`–`FR-030` are included. Candidate entities without confirmed requirements are listed in [Section 7](#7-omitted-candidate-entities-and-design-decisions).
- **Strict analytics honesty:** External social performance metrics live in `ANALYTICS_SNAPSHOT` and are never derived from or merged with `CONTENT_ITEM` workflow counts.
- **Database agnostic:** Data types (`uuid`, `string`, `text`, `integer`, `decimal`, `date`, `timestamp`, `boolean`) stay vendor-neutral until the backend and database stack are selected ([TECH_STACK.md](TECH_STACK.md)).

## 2. Mermaid ER diagram

```mermaid
erDiagram
    %% Identity & Workspace (Planned V1 / Future multi-user)
    USER {
        uuid id PK
        string email UK "Required, normalized lowercase"
        string password_hash "Managed by chosen auth provider"
        string full_name "Required"
        string role_label "Display label only"
        timestamp created_at
        timestamp updated_at
    }

    WORKSPACE {
        uuid id PK
        string name "Required"
        string timezone "IANA string, default TBD"
        string default_currency "ISO 4217, default TBD"
        timestamp created_at
        timestamp updated_at
    }

    WORKSPACE_MEMBER {
        uuid workspace_id PK, FK
        uuid user_id PK, FK
        string member_role "owner | editor | member | admin (TBD)"
        timestamp joined_at
    }

    %% Platforms & Social Accounts
    CONTENT_PLATFORM {
        uuid id PK
        string code UK "youtube | instagram | tiktok | linkedin | x | substack"
        string display_name "Required"
        boolean is_active
    }

    SOCIAL_ACCOUNT {
        uuid id PK
        uuid workspace_id FK
        uuid platform_id FK
        string external_account_id "Provider ID"
        string handle "Channel or @handle"
        string connection_status "connected | expired | revoked"
        text encrypted_token_ref "Never store plaintext secrets"
        timestamp connected_at
    }

    %% Content Management (Maps directly to current localStorage ContentItem)
    CONTENT_ITEM {
        uuid id PK "Current prototype uses string UUID"
        uuid workspace_id FK "Planned multi-tenant scope"
        uuid author_id FK "Creator user"
        uuid platform_id FK "Target platform"
        string title "Required, 3 to 140 chars"
        text description "Optional, max 600 chars"
        string content_type "Post | Reel | Video | Story | Article | Short"
        text caption "Optional, max 1000 chars"
        string status "Draft | In Review | Scheduled | Published"
        date scheduled_date "Local YYYY-MM-DD, required when Scheduled"
        timestamp created_at
        timestamp updated_at
    }

    CONTENT_TAG {
        uuid id PK
        uuid workspace_id FK
        string name "Lowercase normalized tag without #"
    }

    CONTENT_TAG_MAP {
        uuid content_id PK, FK
        uuid tag_id PK, FK
    }

    %% Notifications & Reminders
    NOTIFICATION {
        uuid id PK
        uuid workspace_id FK
        uuid user_id FK
        uuid content_id FK "Nullable, links reminder to item"
        string message "Required"
        string category "reminder | system | collaboration | billing"
        boolean is_read "Default false"
        timestamp trigger_at "Nullable for scheduled reminders"
        timestamp created_at
    }

    %% External Social Performance Analytics (Future)
    ANALYTICS_SNAPSHOT {
        uuid id PK
        uuid workspace_id FK
        uuid social_account_id FK "Nullable for manual entry"
        uuid content_id FK "Nullable for account-level totals"
        date snapshot_date "Required"
        integer views "Optional"
        integer likes "Optional"
        integer comments "Optional"
        integer shares "Optional"
        integer reach "Optional"
        string source "manual | api_sync"
        timestamp recorded_at
    }

    %% Brand Collaborations (Future V2)
    BRAND {
        uuid id PK
        uuid workspace_id FK
        string name "Required"
        string contact_name "Optional"
        string contact_email "Optional"
        text notes "Optional"
        timestamp created_at
        timestamp updated_at
    }

    COLLABORATION {
        uuid id PK
        uuid workspace_id FK
        uuid brand_id FK
        string campaign_title "Required"
        string stage "lead | pitched | active | completed | cancelled (TBD)"
        decimal agreed_amount "Optional"
        string currency "ISO 4217"
        date due_date "Optional"
        text brief_notes "Optional"
        timestamp created_at
        timestamp updated_at
    }

    COLLABORATION_DELIVERABLE {
        uuid id PK
        uuid collaboration_id FK
        uuid content_id FK "Nullable until linked to draft"
        string title "Required"
        string status "pending | in_progress | submitted | approved"
        date due_date "Optional"
    }

    %% Revenue Manager (Future V2)
    REVENUE_CATEGORY {
        uuid id PK
        uuid workspace_id FK
        string name "Sponsorship | Affiliate | AdSense | Product (TBD)"
    }

    REVENUE_ENTRY {
        uuid id PK
        uuid workspace_id FK
        uuid category_id FK
        uuid collaboration_id FK "Nullable if non-sponsorship income"
        string description "Required"
        decimal amount "Required, >= 0"
        string currency "ISO 4217"
        string invoice_ref "Optional"
        string payment_status "expected | invoiced | paid | overdue (TBD)"
        date received_date "Nullable until paid"
        timestamp created_at
        timestamp updated_at
    }

    EXPENSE_ENTRY {
        uuid id PK
        uuid workspace_id FK
        string description "Required"
        string category "Gear | Software | Editing | Other (TBD)"
        decimal amount "Required, >= 0"
        string currency "ISO 4217"
        date expense_date "Required"
        timestamp created_at
    }

    %% AI Studio (Future V2)
    AI_GENERATION {
        uuid id PK
        uuid workspace_id FK
        uuid user_id FK
        uuid content_id FK "Nullable if standalone brainstorm"
        string task_type "idea | hook | script | caption | hashtags | repurpose"
        string provider_model "Provider and model identifier"
        text prompt_text "Required"
        text output_text "Required"
        timestamp created_at
    }

    %% Relationships
    USER ||--o{ WORKSPACE_MEMBER : "joins"
    WORKSPACE ||--o{ WORKSPACE_MEMBER : "has"

    WORKSPACE ||--o{ SOCIAL_ACCOUNT : "connects"
    CONTENT_PLATFORM ||--o{ SOCIAL_ACCOUNT : "hosts"

    WORKSPACE ||--o{ CONTENT_ITEM : "owns"
    USER ||--o{ CONTENT_ITEM : "authors"
    CONTENT_PLATFORM ||--o{ CONTENT_ITEM : "targets"

    WORKSPACE ||--o{ CONTENT_TAG : "defines"
    CONTENT_ITEM ||--o{ CONTENT_TAG_MAP : "tagged_with"
    CONTENT_TAG ||--o{ CONTENT_TAG_MAP : "applied_to"

    WORKSPACE ||--o{ NOTIFICATION : "scopes"
    USER ||--o{ NOTIFICATION : "receives"
    CONTENT_ITEM |o--o{ NOTIFICATION : "triggers"

    WORKSPACE ||--o{ ANALYTICS_SNAPSHOT : "tracks"
    SOCIAL_ACCOUNT |o--o{ ANALYTICS_SNAPSHOT : "reports"
    CONTENT_ITEM |o--o{ ANALYTICS_SNAPSHOT : "measures"

    WORKSPACE ||--o{ BRAND : "manages"
    WORKSPACE ||--o{ COLLABORATION : "owns"
    BRAND ||--o{ COLLABORATION : "sponsors"
    COLLABORATION ||--o{ COLLABORATION_DELIVERABLE : "requires"
    CONTENT_ITEM |o--o{ COLLABORATION_DELIVERABLE : "fulfills"

    WORKSPACE ||--o{ REVENUE_CATEGORY : "defines"
    WORKSPACE ||--o{ REVENUE_ENTRY : "records"
    REVENUE_CATEGORY ||--o{ REVENUE_ENTRY : "classifies"
    COLLABORATION |o--o{ REVENUE_ENTRY : "pays"
    WORKSPACE ||--o{ EXPENSE_ENTRY : "records"

    WORKSPACE ||--o{ AI_GENERATION : "runs"
    USER ||--o{ AI_GENERATION : "requests"
    CONTENT_ITEM |o--o{ AI_GENERATION : "informs"
```

## 3. Entity descriptions

| Entity | Domain | Implementation Status | Purpose | Related Requirements |
|---|---|---|---|---|
| `USER` | Identity | Planned V1 (`TBD`) | Authenticated creator or future team account | `FR-024`, `FR-026` |
| `WORKSPACE` | Identity | Planned V1 (`TBD`) | Tenant boundary owning content, settings, timezone, and currency | `FR-024`, `FR-025` |
| `WORKSPACE_MEMBER` | Identity | Future (`TBD`) | Junction table resolving `USER` ↔ `WORKSPACE` M:N membership & roles | Users & Roles, `OQ-03` |
| `CONTENT_PLATFORM` | Platforms | Local constant list (`CONTENT_PLATFORMS`) | Canonical lookup of supported social channels for manual V1 planning | `FR-012`, `FR-027` |
| `SOCIAL_ACCOUNT` | Platforms | Future | External OAuth-connected creator channel (no secrets in plaintext) | `FR-028`, `FR-029` |
| `CONTENT_ITEM` | Content | **Implemented locally** (`localStorage`) | Core content record used by Overview, Library, Calendar, and Analytics | `FR-006`, `FR-011`–`FR-015`, `FR-017` |
| `CONTENT_TAG` | Content | Local string (`hashtags`) | Normalized reusable tag/hashtag catalog per workspace | `FR-012`, `FR-013` |
| `CONTENT_TAG_MAP` | Content | Planned V1 (`TBD`) | Junction table resolving `CONTENT_ITEM` ↔ `CONTENT_TAG` M:N links | `FR-012`, `FR-013` |
| `NOTIFICATION` | Alerts | Static demo array (`DEMO_NOTIFICATIONS`) | Per-user alert history and future scheduled publishing reminders | `FR-004`, `FR-016` |
| `ANALYTICS_SNAPSHOT` | Analytics | Static demo series (`ANALYTICS_SERIES`) | Time-series social metrics (`views`, `likes`, etc.), separate from item counts | `FR-018` |
| `BRAND` | Collaborations | Planned V2 | Brand/sponsor contact record | `FR-019` |
| `COLLABORATION` | Collaborations | Planned V2 | Sponsorship deal, stage, agreed fee, and due date | `FR-019` |
| `COLLABORATION_DELIVERABLE` | Collaborations | Planned V2 | Tracked deliverable checklist item optionally linked to a `CONTENT_ITEM` | `FR-020` |
| `REVENUE_CATEGORY` | Revenue | Planned V2 | Workspace-level income source categories | `FR-021`, `FR-023` |
| `REVENUE_ENTRY` | Revenue | Static demo KPI (`DEMO_REVENUE_KPI`) | Income, invoice reference, and payment status tracking | `FR-021`–`FR-023` |
| `EXPENSE_ENTRY` | Revenue | Planned V2 | Creator business expense ledger | `FR-021`, `FR-023` |
| `AI_GENERATION` | AI Studio | Planned V2 | Saved prompt/output history from future AI provider integrations | `FR-008`–`FR-010` |

## 4. Relationship explanations and cardinality

| Relationship | Cardinality | Optionality & Reason |
|---|---|---|
| `USER` ↔ `WORKSPACE` via `WORKSPACE_MEMBER` | **M:N** (resolved as two `1:N`) | Supports single-owner workspaces in V1 and future team/agency roles without schema redesign |
| `WORKSPACE` → `SOCIAL_ACCOUNT` | **1:N** | A workspace may connect zero or more external social accounts in future releases |
| `CONTENT_PLATFORM` → `SOCIAL_ACCOUNT` | **1:N** | One platform (`YouTube`, etc.) hosts many connected accounts across workspaces |
| `WORKSPACE` → `CONTENT_ITEM` | **1:N** | Every content item belongs strictly to one workspace |
| `USER` → `CONTENT_ITEM` | **1:N** | Tracks who authored each content record |
| `CONTENT_PLATFORM` → `CONTENT_ITEM` | **1:N** | Current prototype associates each content item with one primary target platform |
| `CONTENT_ITEM` ↔ `CONTENT_TAG` via `CONTENT_TAG_MAP` | **M:N** (resolved as two `1:N`) | Replaces flat `hashtags` text with normalized, filterable, reusable tags |
| `WORKSPACE` / `USER` → `NOTIFICATION` | **1:N** | Alerts are scoped to a workspace and recipient user |
| `CONTENT_ITEM` → `NOTIFICATION` | **0..1:N** | Publishing reminders reference a content item; general alerts leave `content_id` null |
| `WORKSPACE` → `ANALYTICS_SNAPSHOT` | **1:N** | Isolates social metrics per workspace |
| `SOCIAL_ACCOUNT` / `CONTENT_ITEM` → `ANALYTICS_SNAPSHOT` | **0..1:N** | Supports both account-level totals and post-level metrics, plus manual snapshots |
| `WORKSPACE` → `BRAND` & `COLLABORATION` | **1:N** | Keeps brand contacts and campaigns workspace-scoped |
| `BRAND` → `COLLABORATION` | **1:N** | One brand may sponsor multiple campaigns over time |
| `COLLABORATION` → `COLLABORATION_DELIVERABLE` | **1:N** | One sponsorship campaign can contain multiple deliverables |
| `CONTENT_ITEM` → `COLLABORATION_DELIVERABLE` | **0..1:N** | A deliverable may exist before drafting starts, then link to a `CONTENT_ITEM` |
| `WORKSPACE` → `REVENUE_CATEGORY`, `REVENUE_ENTRY`, `EXPENSE_ENTRY` | **1:N** | All financial records belong strictly to one workspace |
| `REVENUE_CATEGORY` → `REVENUE_ENTRY` | **1:N** | Classifies every income record under a consistent category |
| `COLLABORATION` → `REVENUE_ENTRY` | **0..1:N** | Sponsorship payouts link to a collaboration (supports split payments/deposits); non-deal income leaves `collaboration_id` null |
| `WORKSPACE` / `USER` → `AI_GENERATION` | **1:N** | Audits AI usage, costs, and outputs per workspace and user |
| `CONTENT_ITEM` → `AI_GENERATION` | **0..1:N** | Ideas can start standalone or remain linked to a drafted `CONTENT_ITEM` |

## 5. Primary key and foreign key strategy

- **Surrogate primary keys:** `uuid` for all core entities (matches the current prototype's `crypto.randomUUID()` ID generation in `contentStorage.js` and avoids exposing sequential record counts).
- **Composite primary keys on junction tables:** `(workspace_id, user_id)` on `WORKSPACE_MEMBER` and `(content_id, tag_id)` on `CONTENT_TAG_MAP` enforce uniqueness natively without extra surrogate columns.
- **Tenant isolation:** Nearly every workspace-owned entity carries `workspace_id` directly so authorization policies and queries stay simple and indexed.
- **Referential deletion behavior (recommended once implemented):**
  - `ON DELETE CASCADE`: `WORKSPACE_MEMBER`, `CONTENT_TAG_MAP`, `COLLABORATION_DELIVERABLE` (when parent `COLLABORATION` is removed).
  - `ON DELETE SET NULL`: optional links such as `NOTIFICATION.content_id`, `COLLABORATION_DELIVERABLE.content_id`, `REVENUE_ENTRY.collaboration_id`, and `AI_GENERATION.content_id` (preserves historical logs, deals, and revenue records when a draft is deleted).
  - `ON DELETE RESTRICT`: lookup references (`CONTENT_PLATFORM`, `REVENUE_CATEGORY`) to avoid orphaned classifications.

## 6. Important constraints and indexes

| Entity | Unique Constraints | Recommended Indexes & Checks |
|---|---|---|
| `USER` | `UNIQUE (email)` | Normalize email lowercase before insert |
| `WORKSPACE_MEMBER` | `PK (workspace_id, user_id)` | Index `(user_id)` for fast workspace lookup |
| `CONTENT_PLATFORM` | `UNIQUE (code)` | Seeded lookup table |
| `SOCIAL_ACCOUNT` | `UNIQUE (platform_id, external_account_id)` | Index `(workspace_id, platform_id)` |
| `CONTENT_ITEM` | `PK (id)` | Index `(workspace_id, status, scheduled_date)`, `(workspace_id, created_at DESC)`; `CHECK` length of `title` 3–140 chars; `CHECK` `status <> 'Scheduled' OR scheduled_date IS NOT NULL` |
| `CONTENT_TAG` | `UNIQUE (workspace_id, name)` | Normalized lowercase tag name |
| `NOTIFICATION` | `PK (id)` | Index `(user_id, is_read, created_at DESC)` |
| `ANALYTICS_SNAPSHOT` | `PK (id)` | Index `(workspace_id, snapshot_date)`, `(content_id, snapshot_date)`; non-negative metric checks |
| `COLLABORATION` | `PK (id)` | Index `(workspace_id, stage, due_date)`; `CHECK (agreed_amount >= 0)` |
| `REVENUE_CATEGORY` | `UNIQUE (workspace_id, name)` | Scoped per workspace |
| `REVENUE_ENTRY` | `PK (id)` | Index `(workspace_id, payment_status, received_date)`; `CHECK (amount >= 0)` |
| `EXPENSE_ENTRY` | `PK (id)` | Index `(workspace_id, expense_date)`; `CHECK (amount >= 0)` |
| `AI_GENERATION` | `PK (id)` | Index `(workspace_id, created_at DESC)` |

## 7. Omitted candidate entities and design decisions

To keep the schema minimal and aligned with confirmed requirements rather than over-engineering:

- **No separate `CREATOR_PROFILE` table:** Basic profile details (`full_name`, `role_label`, `email`) live on `USER`, and workspace preferences (`timezone`, `default_currency`) live on `WORKSPACE`. Add a profile table only if rich public creator bios/portfolios are introduced later.
- **No separate `CALENDAR_EVENT` / `CONTENT_SCHEDULE` tables:** In Creovate's current architecture, **Content Calendar** reads `CONTENT_ITEM.scheduled_date` directly. Introducing a duplicate scheduling table would risk out-of-sync dates unless recurring events or multi-slot cross-posting are approved.
- **No `CONTENT_CATEGORY` or `CONTENT_ATTACHMENT` tables:** Current requirements cover `content_type`, `platform`, and `hashtags`/`tags`. Media/file uploads and hierarchical folders are not currently scoped (`TBD`).
- **No split `PLATFORM_METRICS` / `CONTENT_PERFORMANCE` tables:** A single `ANALYTICS_SNAPSHOT` entity with nullable `social_account_id` and `content_id` covers both account-level and post-level metrics cleanly for early versions.
- **No separate `COLLABORATION_PAYMENT` table:** `REVENUE_ENTRY` already supports an optional `collaboration_id` FK and `payment_status`/`invoice_ref`, enabling one or multiple payouts per deal without duplicating ledger tables.
- **No `AI_CONVERSATION` / `AI_MESSAGE` tables:** Planned AI Studio requirements (`FR-008`–`FR-010`) specify prompt-based drafting and repurposing rather than multi-turn chat threads. Revisit if conversational chat history becomes a confirmed requirement.

## 8. Implemented vs. planned entities

| Layer | Status | Details |
|---|---|---|
| **Browser `localStorage` (`ContentItem`)** | **Implemented (prototype)** | Stored as a JSON array under `creovate_content_library_v1` via [contentStorage.js](../frontend/src/data/contentStorage.js). Includes flat `platform` string and `hashtags` string; no `workspace_id` or `author_id` yet. |
| **Static demo fixtures** | **Implemented (read-only UI previews)** | `CREATOR_PROFILE`, `DEMO_REVENUE_KPI`, `ANALYTICS_SERIES`, and `DEMO_NOTIFICATIONS` in [dashboardData.js](../frontend/src/data/dashboardData.js). Not backed by any database. |
| **Database tables (`17` conceptual entities)** | **Not implemented (`TBD`)** | Zero migrations, ORM models, backend routes, or SQL databases exist in `backend/`. |

## 9. Future database implementation considerations

1. **Stack decision first:** Select the backend runtime and database (e.g., managed Postgres vs. SQLite vs. BaaS) only after resolving `OQ-05` (portfolio vs. commercial SaaS) and `OQ-06` (budget limits) in [REQUIREMENTS.md](REQUIREMENTS.md).
2. **Migration path from `localStorage`:** Keep `frontend/src/data/contentStorage.js` as the single data-access boundary so replacing local calls with API requests (plus an optional one-time import of existing browser drafts) stays isolated from UI components.
3. **Cross-workspace security:** Enforce row-level or server-side authorization checks using `WORKSPACE_MEMBER` on every query before enabling multi-user access (`OQ-03`).
4. **Currency & engagement rules:** Confirm exact decimal precision, multi-currency conversion (`OQ-07`), and engagement-rate formulas (`OQ-08`) before locking production SQL columns.
5. **Sensitive data:** Store OAuth credentials via encrypted secret references (`SOCIAL_ACCOUNT.encrypted_token_ref`) and manage password hashing through a vetted auth provider rather than custom cryptography.
6. **Phased rollout:** Start with core tables (`USER`, `WORKSPACE`, `CONTENT_PLATFORM`, `CONTENT_ITEM`, `CONTENT_TAG`, `CONTENT_TAG_MAP`, `NOTIFICATION`), then add V2 tables (`BRAND`, `COLLABORATION`, `COLLABORATION_DELIVERABLE`, `REVENUE_*`, `EXPENSE_ENTRY`, `ANALYTICS_SNAPSHOT`, `AI_GENERATION`) only as each module is approved.

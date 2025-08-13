## Visor — Unified App Portfolio HUD (Context)

Visor is your pilot-style heads-up display for apps. It centralizes identity, links, metrics, finances, and actions for every project. The core innovation is a smart linking system: reusable Base Stacks define standard services (hosting, API providers, analytics, social, development), and each new app inherits stack links by selection while allowing app-specific custom links. The result is a fast, repeatable way to spin up professional, consistent app cards with minimal manual setup.

This context file is the single source of truth for the MVP. It defines the concept, data model, and phased plan to ship quickly and iterate. Keep it simple, ship frequently, and resist feature bloat.

### Core Concept

- Visor is a unified dashboard for monitoring multiple apps in one view.
- Each app is represented by an App Card with: identity, quick links, finances, key metrics, social proof, and quick actions.
- Reusable Base Stacks provide auto-linked services; apps inherit links from selected stacks and can add custom links.

### Smart Linking System

- Pre-defined Base Stacks (Hosting, API, Analytics, Social, Development)
- Apps select stacks during creation; links auto-populate
- App-specific customization fills variables (e.g., project name, handles)
- Custom links can be added per app

### App Card Structure

1) Identity
- App name, logo, tagline
- README snippet (expandable)
- Status (🟢 live, 🟡 issues, 🔴 down)

2) Quick Links Bar (inherited + custom)
- Examples: Live, GitHub, Analytics, Hosting, +Add Link
- Smart icons per service

3) Financial Dashboard
- Revenue streams, cost breakdown, net profit, trend

4) Metrics Grid (4 KPIs)
- Users Today, Uptime, API Calls, Load Time

5) Social Proof Bar
- Platform icons with follower counts, total reach, engagement rate

6) Quick Actions
- View Details, Download Backup, Clone Template, Edit Links

### Creating a New App — Flow

1) Click Add New App
2) Enter name, URL, description
3) Select Base Stacks (checkboxes)
4) Provide stack customization values (e.g., project name, handles)
5) Add optional custom links
6) Save → App Card created with all links

---

## Supervisor Prompt (Complete)

I'm building "Visor" — a unified dashboard for monitoring my app portfolio.

CONCEPT:
Visor is like a pilot's heads-up display for app developers. It shows all critical information about multiple apps in one view.

CORE INNOVATION — Smart Linking System:
- Pre-defined "Base Stacks" reused across apps
- Each new app inherits links from selected base stacks
- Support custom links unique to each app
- Everything connects intelligently

BASE STACK TEMPLATES (Reusable):

1) Hosting Templates
- Vercel Stack (dashboard, usage, domains, analytics)
- Netlify Stack (dashboard, analytics, forms, functions)
- GitHub Pages Stack
- Custom VPS Stack

2) API Service Templates
- OpenAI Stack (usage, billing, playground, api keys)
- Stripe Stack (dashboard, customers, webhooks)
- Firebase Stack (console, auth, database)
- Supabase Stack (dashboard, tables, storage)

3) Analytics Templates
- Google Stack (Analytics, Search Console, AdSense)
- Privacy-First Stack (Plausible, SimpleAnalytics)
- Developer Stack (Sentry, LogRocket, Hotjar)

4) Social Media Templates
- Creator Stack (Twitter, Instagram, TikTok, YouTube)
- Professional Stack (LinkedIn, Twitter, GitHub)
- Marketing Stack (Facebook, Instagram, Pinterest)

5) Development Templates
- Repository Stack (GitHub repo, issues, actions)
- Documentation Stack (README, Wiki, API docs)
- Testing Stack (Testing URLs, Staging, Production)

VISOR APP CARD STRUCTURE:
1) Identity
2) Quick Links Bar (inherited + custom)
3) Financial Dashboard
4) Metrics Grid (4 KPIs)
5) Social Proof Bar
6) Quick Actions

CREATING A NEW APP FLOW:
1) Add New App → Info
2) Select Base Stacks
3) Auto-generate links
4) Add custom links
5) Save → App card created with all links

DATABASE STRUCTURE NEEDED:
- base_stacks (template definitions)
- stack_links (URLs in each stack)
- apps (applications)
- app_stacks (which stacks each app uses)
- custom_links (unique links per app)
- financial_data (revenue/costs)
- metrics_snapshots (historical data)

Please help me:
1) Refine this concept
2) Create the complete context file
3) Design the data structure
4) Plan implementation phases
5) Suggest the best tech stack for Visor

I want Visor to be the command center I check every morning!

---

## Base Stack Templates — JSON Example

```json
{
  "hosting_stacks": {
    "vercel": {
      "id": "vercel-stack",
      "name": "Vercel Hosting",
      "icon": "▲",
      "links": {
        "dashboard": "https://vercel.com/dashboard",
        "usage": "https://vercel.com/dashboard/usage",
        "domains": "https://vercel.com/dashboard/domains",
        "analytics": "https://vercel.com/analytics"
      },
      "auth_needed": true,
      "cost_tracking": true
    },
    "netlify": {
      "id": "netlify-stack",
      "name": "Netlify Hosting",
      "icon": "🔷",
      "links": {
        "dashboard": "https://app.netlify.com",
        "analytics": "https://app.netlify.com/analytics",
        "forms": "https://app.netlify.com/forms",
        "functions": "https://app.netlify.com/functions"
      }
    }
  },
  "api_stacks": {
    "openai": {
      "id": "openai-stack",
      "name": "OpenAI API",
      "icon": "🤖",
      "links": {
        "usage": "https://platform.openai.com/usage",
        "api_keys": "https://platform.openai.com/api-keys",
        "playground": "https://platform.openai.com/playground",
        "billing": "https://platform.openai.com/account/billing"
      },
      "cost_tracking": true,
      "usage_endpoint": "/api/openai/usage"
    }
  },
  "social_stacks": {
    "creator_pack": {
      "id": "creator-social",
      "name": "Creator Social Pack",
      "icon": "📱",
      "links": {
        "twitter": "https://twitter.com/",
        "instagram": "https://instagram.com/",
        "tiktok": "https://tiktok.com/@",
        "youtube": "https://youtube.com/channel/"
      },
      "requires_handles": true
    }
  }
}
```

## Individual App Configuration — JSON Example

```json
{
  "app_id": "todo-premium",
  "name": "Todo Premium",
  "created": "2024-01-15",
  "base_stacks": ["vercel-stack", "openai-stack", "creator-social"],
  "stack_customization": {
    "vercel-stack": {
      "project_name": "todo-premium",
      "custom_domain": "todopremium.app"
    },
    "creator-social": {
      "twitter": "todopremiumapp",
      "instagram": "todopremiumapp",
      "tiktok": "todopremium"
    }
  },
  "custom_links": {
    "customer_support": {
      "name": "Support Desk",
      "url": "https://support.todopremium.app",
      "icon": "🎫"
    },
    "stripe_products": {
      "name": "Stripe Products",
      "url": "https://dashboard.stripe.com/products/prod_xxx",
      "icon": "💳"
    },
    "blog_posts": {
      "name": "Marketing Blog",
      "url": "https://blog.todopremium.app",
      "icon": "📝"
    }
  }
}
```

---

## Data Model (SQL, minimal but extensible)

Use simple numeric IDs for tables, with natural keys where helpful. Prefer JSON columns only for optional metadata, not core relations.

```sql
-- base stacks and their links
CREATE TABLE base_stacks (
  id INTEGER PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,            -- e.g., vercel-stack
  name TEXT NOT NULL,
  category TEXT NOT NULL,              -- hosting | api | analytics | social | dev
  icon TEXT,
  auth_needed BOOLEAN DEFAULT 0,
  cost_tracking BOOLEAN DEFAULT 0,
  metadata JSON
);

CREATE TABLE stack_links (
  id INTEGER PRIMARY KEY,
  base_stack_id INTEGER NOT NULL REFERENCES base_stacks(id) ON DELETE CASCADE,
  link_key TEXT NOT NULL,              -- e.g., dashboard, usage
  name TEXT NOT NULL,                  -- human label
  url_template TEXT NOT NULL,          -- supports {{variables}}
  UNIQUE(base_stack_id, link_key)
);

-- apps and their selected stacks
CREATE TABLE apps (
  id INTEGER PRIMARY KEY,
  app_key TEXT NOT NULL UNIQUE,        -- e.g., todo-premium
  name TEXT NOT NULL,
  url TEXT,
  description TEXT,
  logo_url TEXT,
  status TEXT DEFAULT 'live',          -- live | issues | down
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE app_stacks (
  id INTEGER PRIMARY KEY,
  app_id INTEGER NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
  base_stack_id INTEGER NOT NULL REFERENCES base_stacks(id) ON DELETE CASCADE,
  config JSON,                         -- per-app variables for templates
  UNIQUE(app_id, base_stack_id)
);

-- custom links per app
CREATE TABLE custom_links (
  id INTEGER PRIMARY KEY,
  app_id INTEGER NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
  link_key TEXT NOT NULL,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  UNIQUE(app_id, link_key)
);

-- finances (monthly aggregates)
CREATE TABLE financial_data (
  id INTEGER PRIMARY KEY,
  app_id INTEGER NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
  period TEXT NOT NULL,                -- e.g., 2025-08
  revenue_cents INTEGER DEFAULT 0,
  cost_cents INTEGER DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  UNIQUE(app_id, period)
);

-- metrics snapshots (daily)
CREATE TABLE metrics_snapshots (
  id INTEGER PRIMARY KEY,
  app_id INTEGER NOT NULL REFERENCES apps(id) ON DELETE CASCADE,
  captured_at TEXT NOT NULL,           -- ISO timestamp
  users_today INTEGER,
  uptime_pct REAL,
  api_calls INTEGER,
  load_time_ms INTEGER,
  metadata JSON
);
```

Notes:
- Templates use `url_template` with simple `{{variable}}` interpolation (e.g., `https://vercel.com/{{project_name}}`)
- `app_stacks.config` stores variables for that app/stack (e.g., `project_name`, `handles`)
- Extend with `social_profiles` if you want normalized follower counts later

---

## Minimal JSON Schemas (validation-ready)

```json
{
  "$id": "https://visor/context/base-stacks.schema.json",
  "type": "object",
  "patternProperties": {
    ".+_stacks$": {
      "type": "object",
      "additionalProperties": {
        "type": "object",
        "required": ["id", "name", "links"],
        "properties": {
          "id": {"type": "string"},
          "name": {"type": "string"},
          "icon": {"type": "string"},
          "links": {"type": "object", "additionalProperties": {"type": "string"}},
          "auth_needed": {"type": "boolean"},
          "cost_tracking": {"type": "boolean"},
          "usage_endpoint": {"type": "string"},
          "requires_handles": {"type": "boolean"}
        }
      }
    }
  },
  "additionalProperties": false
}
```

```json
{
  "$id": "https://visor/context/app-config.schema.json",
  "type": "object",
  "required": ["app_id", "name", "base_stacks"],
  "properties": {
    "app_id": {"type": "string"},
    "name": {"type": "string"},
    "created": {"type": "string"},
    "base_stacks": {"type": "array", "items": {"type": "string"}},
    "stack_customization": {"type": "object", "additionalProperties": {"type": "object"}},
    "custom_links": {"type": "object", "additionalProperties": {
      "type": "object",
      "required": ["name", "url"],
      "properties": {
        "name": {"type": "string"},
        "url": {"type": "string", "format": "uri"},
        "icon": {"type": "string"}
      }
    }}
  }
}
```

---

## Implementation Phases

Phase 1 — Static Prototype (Week 1)
- Build beautiful App Card HTML/CSS
- Links sections (base + custom)
- Responsive grid layout
- Dummy data

Phase 2 — Link Management System (Week 2)
- Base stack templates JSON and CRUD UI
- "Add New App" form with stack selection
- Custom link addition
- Link chip UI with icons and hover states

Phase 3 — Data Persistence (Week 3)
- Start with Local Storage (export/import JSON)
- Optionally: SQLite via Prisma (file-backed for simplicity)
- Backup system (download JSON/SQLite)

Phase 4 — Live Integrations (Week 4+)
- Vercel API (usage)
- Google Analytics API
- Uptime monitor
- Cost calculations

---

## Tech Stack (pragmatic, MVP-first)

- Frontend: Next.js (App Router) + Tailwind CSS + shadcn/ui + Lucide icons
- State: Zustand (simple, explicit) or URL/search params for filters
- Charts: Recharts or Chart.js
- Storage (MVP): localStorage; later SQLite (Prisma) or Supabase Postgres
- Auth (later): GitHub OAuth via NextAuth.js (only if needed)
- Packaging (optional): Tauri for desktop (bundled SQLite) if you want offline

Why: Fast to build, minimal boilerplate, huge ecosystem, strong DX. Keep pages/components under ~150–200 LOC each.

---

## Morning Dashboard Priorities (Example Data)

```json
{
  "overview": {
    "totalApps": 12,
    "appsOnline": 11,
    "totalMonthlyProfit": "$3,247",
    "totalMonthlyCosts": "$487",
    "netProfit": "$2,760",
    "topPerformer": "Todo Premium (+$1,200)"
  },
  "alerts": [
    "⚠️ Weather Pro API costs up 40% this week",
    "🎉 Todo Premium hit 1,000 users!",
    "🔴 Recipe App down for 5 minutes"
  ]
}
```

---

## Next Step (Phase 1)

Build the App Card component (HTML/CSS) with placeholder data:
- Header with app name and status dot
- Links section (base + custom) with chips
- Financial metrics (revenue, costs, profit)
- Metrics grid (4 KPIs)
- Social proof bar
- Action buttons

Ship the static card first. Then wire real data and templates.



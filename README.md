# KRE8ECH — Student Technology & Builder Initiative

> **LEARN • BUILD • INNOVATE**  
> *Helping school students transition from technology consumers to technology creators.*

A premium, modern, fully responsive web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed specifically around the white-and-yellow Capabl-inspired visual aesthetic with custom flat-vector technology sticker illustrations, bold typography, and interactive student and admin workflows.

---

## 🎨 Brand & Design System

- **Primary Yellow Accent:** `#F6C900`
- **Warm Cream Background:** `#FFF9E8`
- **Charcoal Typography:** `#202124`
- **Dark Elements & Borders:** `#121316` / `#202124`
- **Light Grey / Neutral:** `#F5F5F5` / `#707070`
- **Original Logo Assets:** Utilizes the authentic supplied KRE8ECH wordmark (`/public/images/kre8ech-logo-full.png`) and K8 icon (`/public/images/kre8ech-logo-mark.png`).

---

## 🚀 Key Features & Pages

| Route | Description |
|---|---|
| `/` | **Homepage**: Hero with interactive technology stickers, Mission (User → Explorer → Builder → Innovator), 3 Pillars (Learn, Build, Innovate), Four-Week Builder Program spotlight, Saksham Hackathon win story, and featured builds. |
| `/builder-program` / `/curriculum` | **The Four-Week Builder Program**: Interactive week-by-week roadmap (Weeks 1 to 4, 12 total days). Daily 90-minute structure (60m guided live + 30m dedicated doubt solving), expected student outputs, tools, offline hackathon spotlight, and FAQs. |
| `/projects` | **Projects & Build Showcase**: Student prototypes with category filters, technology tags, live demo/GitHub links, and deep-dive specification modals. |
| `/achievements` | **Achievements & Our Story**: Spotlight on securing **1st Position / Overall Champions** at the *Agentic AI Saksham Hackathon*, plus Ideation and Promothon track honors. Includes team story and key learnings. |
| `/hackathons` | **Hackathons & Challenges**: Organized by status (*Registration Open, Upcoming, Ongoing, Completed*), rules, schedule, prizes, and team registration. |
| `/problem-statements` | **Problem Statements Bank**: Searchable challenge briefs filterable by category, difficulty (*Beginner, Intermediate, Advanced*), and status (*Open/Closed*). |
| `/register` | **Student Onboarding**: Real form validation capturing name, email, school, class level, city, and technology interests. Automatically creates an active student session. |
| `/login` | **Student Login**: Instant access to the Student Portal with one-click demo credentials. |
| `/dashboard` | **Student Portal Dashboard**: Displays personalized student profile, weekly curriculum progress, cohort announcements, problem statements, and hackathon participation status. |
| `/about` | **About KRE8ECH**: Company genesis, mission, core values, and school partnership programs. |
| `/contact` | **Contact & School Collaboration**: Multi-category enquiry form for students, schools, and mentors. |

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom stickers, borders, and animations
- **Icons:** Lucide React & Handcrafted Vector Sticker SVGs
- **Data Persistence:** Client-side synchronized storage (`src/lib/storage.ts`) with live editing across Admin and Student views

---

## 💻 Running the Application

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Serve
```bash
npm run build
npm run start
```

---

## 📊 Google Sheets & Excel Auto-Sync

Student submissions from `/register`, `/register/hackready`, and `/contact` automatically append rows to Google Sheets (which can be opened directly in Excel or downloaded via **File → Download → Microsoft Excel (.xlsx)**):

1. Open [sheets.new](https://sheets.new) → **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, and save.
2. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` URL.
3. Add `NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL` with that URL in **Cloudflare Pages → Settings → Environment variables** (and in `.env.local` for local dev), then redeploy.

---

## 🔐 Sign in with Google (Student Portal & Registration Quick-Fill)

`/login`, `/register`, and `/register/hackready` support Google Identity Services (`src/lib/googleAuth.ts`):

1. Open [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) and create an **OAuth 2.0 Client ID** (**Web application**).
2. Add **`https://kre8ech.online`** (and `https://kre8ech.pages.dev` / `http://localhost:3000` if needed) under **Authorized JavaScript origins**.
3. Set **`NEXT_PUBLIC_GOOGLE_CLIENT_ID`** in **Cloudflare Pages → Settings → Environment variables** (and `.env.local`) and redeploy.

---

## 📈 Google Analytics 4 (GA4)

Page views and key conversion events (`generate_lead`, `contact_enquiry`, `login`, `whatsapp_click`, `forge_3d_mode`) are tracked via `src/lib/analytics.ts` and `src/components/analytics/GoogleAnalytics.tsx`:

1. Create a Google Analytics 4 property & **Web data stream** for `https://kre8ech.online` at [analytics.google.com](https://analytics.google.com).
2. Copy your **Measurement ID** (`G-XXXXXXXXXX`).
3. Set **`NEXT_PUBLIC_GA_MEASUREMENT_ID`** in **Cloudflare Pages → Settings → Environment variables** (or update `DEFAULT_GA_MEASUREMENT_ID` in `src/lib/analytics.ts`) and redeploy.

---

## 🔍 SEO & Compliance Pages

- **Canonical Domain:** `https://kre8ech.online` (`src/lib/siteConfig.ts`, `src/lib/seo.ts`)
- **Automated Static SEO Assets:** `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, OpenGraph/Twitter meta tags, and Schema.org JSON-LD (`EducationalOrganization`, `WebSite`, `Course`).
- **Compliance & Payment Gateway Readiness:** `/privacy-policy`, `/terms`, and `/refund-policy`.

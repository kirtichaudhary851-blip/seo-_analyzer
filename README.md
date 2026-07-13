# Woorank-like SEO Analyzer

## Development Roadmap

This project should be implemented **phase by phase**. Each phase must be completed, tested, and committed before moving to the next one.

**Important Rules**

- Do NOT skip phases.
- Do NOT implement future phase features early.
- Each phase should produce a working application.
- Keep the architecture modular so new analyzers can be added easily.
- Every analyzer should return structured JSON.
- Each phase should have its own scoring logic.
- APIs should remain backward compatible.

---

## Frontend (Phase 1) — Setup

The Phase 1 frontend lives at the project root and is built with React 19,
Vite, TypeScript, Tailwind CSS, and shadcn/ui.

### Install and run

```bash
npm install
cp .env.example .env   # set VITE_API_BASE_URL to your backend
npm run dev
```

### Scripts

| Script                 | Purpose                             |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the Vite dev server           |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Preview the production build        |
| `npm run lint`         | Run ESLint                          |
| `npm run format`       | Format the codebase with Prettier   |
| `npm run format:check` | Check formatting without writing    |

### Structure

```
src/
├── assets/
├── components/
│   ├── common/     # Loader, ErrorMessage, SectionHeading
│   ├── layout/      # Navbar, Footer, Container, AppLayout
│   ├── seo/         # SEO report cards (Title, Meta, Headings, ...)
│   └── ui/          # shadcn/ui primitives
├── constants/       # API endpoints, route paths
├── hooks/           # useAnalyzeWebsite
├── pages/
│   ├── Home/        # URL submission form
│   └── Report/       # SEO report display
├── routes/          # React Router route tree
├── schemas/         # Zod validation schemas
├── services/        # Axios client + API calls
├── types/           # Shared TypeScript interfaces
└── utils/           # Error-message helpers, etc.
```

The Home page posts to `POST /api/analyze` and passes the returned report to
the Report page via router state — no backend is required to browse the UI,
but analyzing a URL needs the API described below running at
`VITE_API_BASE_URL`.

---

# Phase 1 — Core SEO Audit (MVP)

## Objective

Build the minimum working SEO analyzer.

This phase should analyze the HTML document only.

### Features

### SEO Audit

- Analyze page title
- Analyze meta description
- Analyze heading structure (H1–H6)
- Detect duplicate headings
- Validate heading hierarchy

### Backend

- Express server
- URL validation
- Website fetching (Axios)
- HTML parsing (Cheerio)

### API

```
POST /api/analyze
```

Request

```json
{
  "url": "https://example.com"
}
```

Response

```json
{
  "success": true,
  "report": {
    "title": {},
    "metaDescription": {},
    "headings": {}
  }
}
```

### Frontend

- URL input
- Analyze button
- Display SEO Audit results

### Deliverable

A working SEO Audit that analyzes titles, meta descriptions, and headings.

---

# Phase 2 — Image & Link Analysis

## Objective

Expand the crawler to analyze images and links.

### Features

## Image Analysis

- Count images
- Detect missing alt attributes
- Count optimized images

## Link Analysis

- Count internal links
- Count external links
- Link distribution

### API

Extend existing report.

```json
{
  "images": {},
  "links": {}
}
```

### Frontend

Display:

- Image report
- Link report

### Deliverable

A complete image and link analyzer.

---

# Phase 3 — URL & Technical SEO

## Objective

Analyze technical SEO factors.

### Features

## URL Analysis

- URL length
- URL readability
- Special characters
- URL structure

## Technical SEO

- HTTPS detection
- robots.txt detection
- sitemap.xml detection
- Canonical tag detection
- Redirect detection
- Indexability
- Structured data detection
- Mobile friendliness detection

### Deliverable

A technical SEO report similar to Woorank basics.

---

# Phase 4 — Content Analysis

## Objective

Analyze the actual page content.

### Features

- Content length
- Word count
- Keyword presence
- Readability
- Heading hierarchy validation

### Deliverable

A complete content quality analyzer.

---

# Phase 5 — Metadata Analysis

## Objective

Analyze social metadata.

### Features

- Open Graph tags
- Twitter Cards
- Social metadata presence

### Deliverable

Social SEO report.

---

# Phase 6 — Performance Analysis

## Objective

Measure website performance.

### Features

- Lighthouse integration
- Core Web Vitals
- Basic page speed metrics

### Deliverable

Performance report with Lighthouse metrics.

---

# Phase 7 — SEO Scoring Engine

## Objective

Generate meaningful SEO scores.

### Scores

- Technical SEO Score
- On-Page SEO Score
- Performance Score
- Content Quality Score
- Overall SEO Score (0–100)

### Requirements

- Each analyzer contributes weighted points.
- Overall score should be configurable.
- Include recommendations for deductions.

### Deliverable

Complete SEO scoring engine.

---

# Phase 8 — Asynchronous Processing

## Objective

Move analysis to background jobs.

### Features

```
POST /api/analyze
```

Returns

```json
{
  "jobId": "...",
  "status": "processing"
}
```

```
GET /api/results/:id
```

Returns

```json
{
  "status": "completed",
  "report": {}
}
```

### Deliverable

Background job processing with status tracking.

---

# Phase 9 — Database Integration

## Objective

Persist analysis results.

### Database

MongoDB

### Store

- URL
- Timestamp
- Complete report
- SEO scores
- Job status

### Features

- Analysis history
- Previous reports
- Fetch report by ID

### Deliverable

Persistent storage for reports.

---

# Phase 10 — Frontend Dashboard

## Objective

Build the complete frontend.

### Pages

- Home
- Analysis Results
- Previous Reports
- Error Page

### Components

- URL Form
- Loading Indicator
- Score Cards
- Charts (optional)
- Report Sections

### Deliverable

A polished frontend capable of displaying the full SEO report.

---

# Phase 11 — Deployment

## Backend

Deploy to:

- Render
- Railway
- VPS

## Frontend

Deploy to:

- Vercel

### Deliverable

Live application.

---

# Phase 12 — Documentation

## Required Documents

- README
- API Documentation
- Backend Architecture
- SEO Scoring Explanation
- Deployment Guide

### Deliverable

Complete project documentation.

---

# Suggested Project Structure

```
client/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.jsx

server/
├── config/
├── controllers/
├── routes/
├── services/
│   ├── analyzers/
│   │   ├── seoAudit.js
│   │   ├── imageAnalyzer.js
│   │   ├── linkAnalyzer.js
│   │   ├── technicalAnalyzer.js
│   │   ├── contentAnalyzer.js
│   │   ├── metadataAnalyzer.js
│   │   ├── performanceAnalyzer.js
│   │   └── scoringEngine.js
│   ├── crawler.js
│   └── seoService.js
├── jobs/
├── models/
├── utils/
├── middleware/
└── server.js
```

---

# Development Order

| Phase | Module                | Status   |
| ----- | --------------------- | -------- |
| 1     | SEO Audit             | First    |
| 2     | Image & Link Analysis | Second   |
| 3     | URL & Technical SEO   | Third    |
| 4     | Content Analysis      | Fourth   |
| 5     | Metadata Analysis     | Fifth    |
| 6     | Performance Analysis  | Sixth    |
| 7     | SEO Scoring Engine    | Seventh  |
| 8     | Async Jobs & APIs     | Eighth   |
| 9     | MongoDB Integration   | Ninth    |
| 10    | Frontend Dashboard    | Tenth    |
| 11    | Deployment            | Eleventh |
| 12    | Documentation         | Final    |

**Rule:** Do not start a new phase until the current phase is fully implemented, tested, and working.

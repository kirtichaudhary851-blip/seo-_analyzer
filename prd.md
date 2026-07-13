# Product Requirements Document (PRD)

## Project Title

**Woorank-like SEO Analyzer**

---

# 1. Product Overview

## Objective

Develop a web-based SEO Analyzer that performs comprehensive website SEO audits similar to Woorank without using Woorank APIs or any paid third-party SEO services.

The application must use custom-built logic, open-source libraries, manual crawling techniques, and free APIs (where necessary) to generate SEO reports and scoring.

The system should analyze a website asynchronously, generate structured reports, calculate SEO scores, and present results through a simple frontend interface.

---

# 2. Problem Statement

Website owners often need an SEO audit to identify technical and on-page issues affecting search engine rankings.

Existing platforms such as Woorank are commercial solutions. This project aims to recreate the core functionality using only open-source technologies and custom implementation.

---

# 3. Goals

### Primary Goals

- Analyze any publicly accessible website.
- Generate a complete SEO report.
- Calculate multiple SEO scores.
- Provide actionable recommendations.
- Support asynchronous analysis.
- Deploy the application online.

### Success Criteria

- User submits a URL.
- Analysis begins in the background.
- User receives a Job ID.
- User can retrieve results through an API.
- Frontend displays the complete report.

---

# 4. Target Users

- Website owners
- SEO professionals
- Digital marketers
- Developers
- Students learning SEO

---

# 5. Functional Requirements

## 5.1 Website Analysis Engine

The analyzer shall crawl the submitted website and collect SEO-related information.

### SEO Audit

- Analyze page title
- Analyze meta description
- Analyze heading structure (H1–H6)
- Detect duplicate headings
- Validate heading hierarchy

---

### Image Analysis

- Count total images
- Detect missing alt attributes
- Count optimized images

---

### URL Analysis

- URL length
- HTTPS usage
- URL readability
- Special character detection

---

### Link Analysis

- Count internal links
- Count external links
- Detect broken links (optional)
- Link distribution

---

### Technical SEO

The analyzer shall detect:

- HTTPS / SSL
- robots.txt
- sitemap.xml
- Canonical tag
- Redirects
- Indexability
- Structured Data
- Mobile Friendliness

---

### Performance Analysis

Support:

- Lighthouse integration
- Core Web Vitals (if available)
- Basic page speed metrics

---

### Content Analysis

Analyze:

- Word count
- Keyword presence
- Heading distribution
- Readability
- Content length

---

### Metadata Analysis

Detect:

- Open Graph tags
- Twitter Cards
- Social metadata

---

# 6. SEO Scoring System

The system shall generate five independent scores.

---

## Technical SEO Score

Based on:

- HTTPS
- robots.txt
- sitemap.xml
- Canonical
- Redirects
- Structured Data
- Indexability

---

## On-Page SEO Score

Based on:

- Title
- Meta Description
- Heading Structure
- Images
- Internal Links
- External Links

---

## Performance Score

Based on:

- Lighthouse
- Page Speed
- Core Web Vitals

---

## Content Quality Score

Based on:

- Content Length
- Keyword Usage
- Readability
- Heading Hierarchy

---

## Overall SEO Score

Range:

**0–100**

Overall score should be calculated using weighted averages of the above categories.

The exact scoring algorithm should be documented.

---

# 7. Backend API Requirements

## POST /api/analyze

### Request

```json
{
  "url": "https://example.com"
}
```

### Behaviour

- Validate URL
- Create analysis job
- Start asynchronous processing
- Return Job ID

### Response

```json
{
  "success": true,
  "jobId": "abc123",
  "status": "processing"
}
```

---

## GET /api/results/

### Behaviour

Return:

- Analysis status
- SEO report
- SEO scores

### Response

```json
{
  "success": true,
  "status": "completed",
  "report": {
      ...
  }
}
```

---

# 8. Analysis Workflow

1. User submits URL.
2. Backend validates URL.
3. Job is created.
4. Background analysis starts.
5. Website is crawled.
6. SEO modules execute.
7. Scores are calculated.
8. Results are stored.
9. User retrieves results.

---

# 9. Frontend Requirements

The frontend should provide a simple interface.

### Features

- URL input field
- Analyze button
- Loading indicator
- Progress/status display
- SEO report page
- Error handling
- Previous reports (optional if backend supports history)

---

# 10. Report Structure

The report should include:

## Website Information

- URL
- Page title
- HTTP status
- Final redirected URL

---

## Technical SEO

- HTTPS
- robots.txt
- sitemap.xml
- Canonical
- Redirects
- Structured Data
- Indexability

---

## On-Page SEO

- Meta title
- Meta description
- H1-H6
- Images
- Links

---

## Performance

- Page Speed
- Lighthouse metrics
- Core Web Vitals

---

## Content

- Word count
- Keywords
- Readability
- Heading validation

---

## Metadata

- Open Graph
- Twitter Cards
- Social Tags

---

## Recommendations

List actionable SEO improvements based on detected issues.

---

# 11. Non-Functional Requirements

- Modular architecture
- Scalable backend
- Asynchronous processing
- Clean REST APIs
- Proper error handling
- Input validation
- Logging
- Maintainable codebase

---

# 12. Suggested Tech Stack

### Backend

- Node.js
- Express.js

### Crawling

- Cheerio
- Axios

### Dynamic Rendering (Optional)

- Puppeteer

### Performance

- Lighthouse

### Database

- MongoDB

### Frontend

- React

### Deployment

- Vercel (Frontend)
- Railway / Render (Backend)

---

# 13. Folder Structure (Suggested)

```
client/
    src/
        components/
        pages/
        services/

server/
    controllers/
    routes/
    services/
    jobs/
    models/
    utils/
    config/
    middleware/
    server.js
```

---

# 14. Deliverables

The final submission must include:

- Live deployed application
- GitHub repository
- README
- API documentation
- Backend architecture explanation
- SEO scoring explanation

---

# 15. Constraints

## Not Allowed

- Woorank APIs
- Paid SEO APIs
- Third-party SEO scoring services

## Allowed

- Custom crawler
- Custom scoring logic
- Puppeteer
- Lighthouse
- Cheerio
- Free APIs (if required)
- Open-source libraries

---

# 16. Evaluation Criteria

The project will be evaluated on:

- Accuracy of SEO analysis
- Quality of backend architecture
- Scalability
- Code quality
- Custom implementation
- Deployment quality
- Documentation
- Timely completion

---

# 17. Future Enhancements (Optional)

- Scheduled website monitoring
- Historical SEO reports
- PDF report export
- Email notifications
- Multi-page website crawling
- Competitor comparison
- User authentication
- Dashboard with analytics
- AI-powered SEO recommendations

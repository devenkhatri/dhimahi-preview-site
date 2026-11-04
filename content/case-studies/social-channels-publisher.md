---
title: Social Channels Publisher — Autonomous Multi-Platform Content Distribution Engine
excerpt: >-
  Architected an enterprise-grade full-stack Next.js and Rust-powered publishing
  engine that autonomously formats, rasterizes, and publishes multi-platform social
  media campaigns directly from Microsoft OneDrive to LinkedIn, YouTube, Instagram,
  Facebook, and Skool.
client:
  name: Enterprise Content Operations
  industry: MarTech & Content Operations
  size: 50-100 staff
  location: Global
projectType: Cloud Storage Content Automation & Multi-Channel Publishing
duration: 8 weeks
teamSize: 2
category: ai-automation
services:
  - ai-automation
  - digital-marketing
publishDate: '2026-11-02'
featured: true
challenge: >-
  High-volume content marketing operations faced an acute distribution bottleneck:
  turning raw marketing assets deposited in Microsoft OneDrive into platform-ready
  formats required 45 minutes of manual labor per campaign. Teams struggled with
  manual SVG-to-PNG vector conversions for Meta APIs, mismatched character limits,
  disconnected cloud folders, and missed release windows across five social networks.
solution:
  - >-
    Architected an autonomous OneDrive watcher using Microsoft Graph API to
    instantly ingest completed campaign folders without manual browser uploads
  - >-
    Engineered an automated folder lifecycle that transitions unprocessed folders to
    '-Done' upon successful publication or manual one-click operator sign-off
  - >-
    Embedded native Rust-compiled @resvg/resvg-js for in-memory SVG-to-PNG vector
    rasterization, producing pixel-perfect slides in sub-30ms without disk bloat
  - >-
    Built a distraction-free dark-mode Studio interface with dedicated editor and
    preview tabs for LinkedIn, YouTube, Instagram, Facebook, and Skool
  - >-
    Deployed a serverless relational architecture on Vercel with Turso (libSQL) and
    Drizzle ORM, backed by AES-256-GCM envelope-encrypted credential vaulting
results:
  - label: Distribution Time
    value: 95%
    improvement: reduced from 45 mins to <2 mins
    timeframe: per multi-channel campaign
    icon: ⚡
  - label: Asset Conversion
    value: 100%
    improvement: automated in-memory Rust vector rasterization
    timeframe: zero human manual effort
    icon: 🎨
  - label: Channels Concurrently
    value: "5+"
    improvement: LinkedIn, YouTube, Instagram, Facebook, & Skool
    timeframe: unified single-click publishing
    icon: 🌐
  - label: Infrastructure Overhead
    value: "£0"
    improvement: serverless deployment on Vercel & Turso libSQL
    timeframe: zero VM or DB hosting tax
    icon: 💰
testimonial:
  quote: >-
    Social Channels Publisher eliminated the single most tedious part of our content
    engine. Generating great slides and videos was never the bottleneck—formatting,
    converting, and copying them across five different social portals was. Now, our
    team drops content into OneDrive, reviews it in the Studio, and marks it done.
    What used to take an hour now happens in two minutes.
  author: Content Operations Lead
  position: Head of Growth & Distribution
  company: Enterprise Content Operations
technologies:
  - name: Next.js 16 (App Router & React Server Components)
    category: Framework
  - name: Turso (Distributed Serverless libSQL) & Drizzle ORM
    category: Database
  - name: Microsoft Graph SDK & OneDrive API
    category: Cloud Storage
  - name: '@resvg/resvg-js (Rust Native Rasterizer)'
    category: Image Processing
  - name: Zernio REST API v1
    category: Social Publishing
  - name: TanStack React Query
    category: State Management
  - name: Tailwind CSS 4 (Custom Dark Studio Tokens)
    category: UI/UX
  - name: Node.js AES-256-GCM Authenticated Encryption
    category: Security
images:
  - src: /case-studies/social-channels-publisher-before.png
    alt: Chaotic digital marketer desktop with manual SVG conversion and multiple social media portals open
    type: before
    caption: Fragmented social portals, manual SVG exports, and repetitive copy-pasting
  - src: /case-studies/social-channels-publisher-after.png
    alt: Modern dark-mode multi-channel studio web interface previewing slides and video
    type: after
    caption: Multi-channel Studio interface with in-memory rasterization and OneDrive synchronization
  - src: /case-studies/social-channels-publisher-result.png
    alt: Content distribution telemetry dashboard demonstrating 95% reduction in publishing time
    type: result
    caption: Executive telemetry dashboard visualizing 95% time savings and multi-platform publishing velocity
---

## Project Overview

**Social Channels Publisher** is an enterprise-grade, full-stack automation platform architected by **Dhimahi Technolabs** to autonomously schedule, format, rasterize, and publish multi-platform social media campaigns directly from Microsoft OneDrive to LinkedIn, YouTube, Instagram, Facebook, and Skool via unified APIs.

Designed and delivered under Lead Architect **Deven Goratela**, the platform resolves the critical "last-mile distribution bottleneck" that plagues high-velocity content marketing teams, cutting campaign distribution time from 45 minutes to under 2 minutes.

---

## The Challenge

High-volume content marketing teams face a steep operational tax once content assets are created. Moving slides, video containers, and post copy from cloud storage into social networks created immense friction:

### 1. Incompatible Platform Requirements
- **LinkedIn:** Requires native multi-page PDF documents for interactive document carousel viewing.
- **Instagram & Facebook (Meta Graph API):** Explicitly reject raw vector `.svg` files and require high-DPI rasterized `.png` or `.jpg` buffers.
- **YouTube:** Demands separate video containers paired with character-restricted, SEO-optimized tags and descriptions.
- **Skool Community:** Requires clean Markdown formatting and dedicated media attachments.

### 2. Disconnected Cloud Storage
Creative teams deposit finished assets into shared Microsoft OneDrive folders, but there was zero real-time synchronization between OneDrive and social publishing schedulers. Teams maintained messy spreadsheets to track what was scheduled, resulting in missed release windows and duplicate postings.

### 3. Painful Manual Asset Conversions
Designers spent 30 to 45 minutes per campaign opening graphic software simply to export vector `.svg` slides to PNGs, resize videos, and manually copy captions across four or five native web portals.

### 4. Credential Security Risks
Managing multiple social accounts and agency client profiles with plain-text API credentials exposed teams to credential leakage and unauthorized access risks.

---

## Our Solution & Architecture

Dhimahi Technolabs engineered **Social Channels Publisher** as a modern, resilient, full-stack application built to turn Microsoft OneDrive into an autonomous publishing engine:

```
[ Microsoft OneDrive Storage ] ◄── (MS Graph API OAuth 2.0) ──► [ Next.js 16 App Router ]
(Watched Campaign Folders)                                                │
                                                   ┌──────────────────────┼──────────────────────┐
                                                   ▼                      ▼                      ▼
                                          [ Turso libSQL ]      [ Rust @resvg-js ]      [ Studio UI ]
                                          (Drizzle ORM)         (In-Memory Raster)      (Dark Mode)
                                                   │
                                                   ▼
                                         [ Zernio REST API v1 ]
                                                   │
                ┌──────────────────┬───────────────┼───────────────┬──────────────────┐
                ▼                  ▼               ▼               ▼                  ▼
          [ LinkedIn ]       [ YouTube ]     [ Instagram ]   [ Facebook ]         [ Skool ]
          (Doc Carousel)     (Videos & SEO)  (Raster Slides) (Pages & Feed)       (Rich Markdown)
```

### Architectural Highlights

### 1. OneDrive as the Single Source of Truth
Rather than requiring users to manually upload dozens of files through a web browser, the application directly watches a designated OneDrive parent directory via the **Microsoft Graph API**. Content packages dropped into storage are detected, parsed, and prepared for review instantly.

### 2. Automated `-Done` Folder Lifecycle
We designed an automated folder state machine. Unprocessed folders (e.g., `20261026-0823`) are flagged as **Pending**. Once all target channels are successfully published—or when the operator clicks **"Mark Done & Rename"**—the application automatically renames the OneDrive folder to append `-Done` via the Graph API, creating a self-archiving workflow.

### 3. In-Memory Rust Vector Rasterization (`@resvg/resvg-js`)
To satisfy Meta's requirement for PNG slides without slowing down the server or filling disk space with temporary files, we embedded native Rust-powered `@resvg/resvg-js`. The engine reads vector `.svg` slides directly from memory and produces crisp, pixel-perfect PNG buffers in sub-30 milliseconds.

### 4. Multi-Channel Studio Interface
We crafted a distraction-free, dark-mode web studio featuring dedicated preview and editor tabs for LinkedIn, YouTube, Instagram, Facebook, and Skool. It includes natural slide sorting (`slide-1` to `slide-16`), an integrated HTML5 video player, live character limit enforcement, and a floating multi-select batch action dock.

### 5. Serverless Relational Architecture with Envelope Encryption
To enable seamless deployment on Vercel without sacrificing relational integrity, we decoupled SQLite into a distributed libSQL database powered by **Turso** and **Drizzle ORM**. All third-party API credentials are encrypted at rest using **Node.js native AES-256-GCM** authenticated encryption.

---

## Results & Business Impact

- **⚡ 95% Reduction in Distribution Time:** Cut publishing and scheduling overhead from **45 minutes down to less than 2 minutes** per multi-channel campaign.
- **🎨 100% Elimination of Manual Asset Conversions:** Zero human designer time spent exporting vector slides or resizing images; 100% automated in-memory rasterization.
- **🎯 Zero Missed or Duplicate Releases:** The automated `-Done` folder lifecycle completely eradicated human scheduling errors and synchronization drift across cloud storage.
- **🌐 5+ Channels Orchestrated Concurrently:** Seamless simultaneous distribution across LinkedIn personal profiles, LinkedIn company pages, YouTube, Instagram, Facebook Pages, and Skool communities.
- **💰 Zero Server Infrastructure Costs:** Serverless deployment on Vercel with Turso libSQL reduced recurring database server hosting costs to zero while maintaining sub-50ms query response times.

---

## Technical Challenges & Solutions

### Challenge 1: Overcoming Ephemeral Serverless Filesystems
- **The Hurdle:** Vercel executes Next.js API routes inside stateless, read-only AWS Lambda containers. Traditional file-based SQLite engines (`better-sqlite3`) cannot persist data or acquire write locks across serverless invocations.
- **The Solution:** We transitioned the data layer to **Turso (serverless libSQL)** using `@libsql/client` and Drizzle ORM, backed by an automated migration script allowing local development SQLite databases to synchronize to production cloud clusters seamlessly.

### Challenge 2: Dynamic Rasterization Performance at Scale
- **The Hurdle:** Multi-slide carousels containing 10 to 16 complex SVG illustrations consumed substantial CPU and memory when using headless browser renderers like Puppeteer, often causing serverless function timeouts.
- **The Solution:** We implemented the native Rust-compiled `@resvg/resvg-js` library. Rasterization executes in-memory with sub-30ms performance per slide, eliminating browser process overhead and delivering crisp, high-DPI PNGs directly to social APIs.

### Challenge 3: Secure Multi-Tenant Credential Management
- **The Hurdle:** Supporting multiple social accounts across different brands required storing third-party API tokens without risking plain-text exposure in database tables.
- **The Solution:** We built an envelope-encrypted credential vault utilizing authenticated **AES-256-GCM**. Encryption keys are securely managed via environment variables, ensuring tokens are decrypted only in-memory during active publishing operations.


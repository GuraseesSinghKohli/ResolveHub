# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **GNDEC Students**: Enrolled students at Guru Nanak Dev Engineering College (GNDEC) encountering campus friction (hostel maintenance, library study spaces, academic examinations, campus Wi-Fi, lab equipment). They need an accountable, transparent way to file issues, track resolution milestones in real time, and upvote collective campus concerns.
- **Campus Administrators & Departmental Officers**: Central Redressal authorities, hostel wardens, estate maintenance staff, and departmental coordinators managing incoming complaints, updating resolution lifecycles, and documenting closing summaries for accountability.

## Product Purpose

ResolveHub eliminates fragmented, lost, or ignored campus grievances for GNDEC. It bridges student complaints with institutional accountability through an immutable audit timeline, community issue prioritization, and transparent resolution tracking from filing to verification. Success is defined as zero dropped complaints, faster turnaround time, and trust in campus administration.

## Positioning

Unlike generic ticketing software or bureaucratic physical grievance drop-boxes, ResolveHub is a dedicated, institutional single-campus redressal engine bound directly to GNDEC credentials (`@gndec.ac.in`). It combines public student upvoting with strict administrative audit trails, making campus problem resolution visible and democratically prioritized.

## Operating Context

- **Environment**: Mobile and desktop web accessed across campus Wi-Fi, hostel networks, lab workstations, and mobile devices.
- **Workflow**:
  1. Student authenticates with pre-provisioned `@gndec.ac.in` institutional ID.
  2. Student files grievance with title, campus category, detailed description, exact location (block/room/hall), and photo/media attachments.
  3. Fellow students can discover and upvote community-wide grievances to signal shared impact.
  4. Administrators review new tickets (`Under Review`), dispatch campus maintenance or academic officers (`In Progress`), and record resolution evidence (`Resolved`).
  5. Audit history with timestamps and administrative notes is permanently recorded and visible to all affected parties.

## Capabilities and Constraints

- **Confirmed Capabilities**:
  - Pre-provisioned institutional authentication (no public user registration).
  - Role-scoped consoles: Student Dashboard and Administrator Console.
  - Standardized grievance lifecycle: `Under Review` → `In Progress` → `Resolved`.
  - Filter and search by lifecycle status, category, student name, and keyword.
  - Real-time audit history timeline with administrative comments.
  - Community upvoting and feedback on shared campus concerns.
  - Multi-category routing (Hostel & Mess, Academics & Examination, Library & Study Spaces, Campus Facilities & Civil, IT Services & WiFi, Security & Transport, General Administration).
  - Location tagging (Block, Room, Hall) and photo/media attachment support.
- **Constraints**:
  - Single-campus boundary: Exclusively tailored for Guru Nanak Dev Engineering College (GNDEC).
  - Pre-provisioned accounts only: Public user registration is permanently disabled.
  - Technical stack: React 19, Tailwind CSS v4, Vite, Node.js/Express, MongoDB/Mongoose.

## Brand Commitments

- **Name**: ResolveHub
- **Institution**: Guru Nanak Dev Engineering College (GNDEC), Ludhiana
- **Logo / Crest**: Official GNDEC emblem (`/gndec_logo.png`)
- **Color Palette**: Charcoal (`#20242B`) × Mint (`#7CE3C3`) × Soft Lilac (`#C4B5FD`)
- **Typography**: Plus Jakarta Sans (Headings) + Inter (Body/Forms/Tables) + JetBrains Mono (Ticket IDs & Roll Numbers)
- **Tone & Voice**: Authoritative, transparent, respectful, objective, and accountable. No bureaucratic jargon or obfuscated status labels.

## Evidence on Hand

- Official GNDEC crest asset at [frontend/public/gndec_logo.png](frontend/public/gndec_logo.png).
- 6 realistic campus seed grievances populated with timestamps in July 2026.
- Operational MERN backend and responsive Vite frontend.

## Product Principles

1. **Radical Transparency**: Every status transition, administrative note, and timestamp is permanently recorded in an immutable audit timeline.
2. **Community-Driven Urgency**: Shared campus problems gain administrative urgency through student upvoting and collective signal rather than squeaky-wheel individual escalations.
3. **Frictionless Precision**: Submissions capture concrete facts (exact block, room, photos) in seconds without bureaucratic barriers.
4. **Institutional Dignity**: A polished, modern interface that respects the student body and reflects a forward-looking engineering institution.

## Accessibility & Inclusion

- WCAG 2.1 AA target compliance across both Light and Dark themes.
- High-contrast text pairing (Charcoal `#20242B` text on Mint `#7CE3C3` buttons, ~12:1 contrast ratio).
- Keyboard accessibility for all interactive dialogs, status modals, and filter controls.

## Day 01 · Monday, 22nd June 2026

- **Module / Focus Area:** Problem Identification & Campus Scope Definition
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Supervisor Approved

### Objectives
- Conduct a requirement elicitation study of the grievance handling mechanisms currently operational across the GNDEC campus.
- Identify pain points faced by resident hostel students, day scholars, faculty, and administrative departments.

### Work Carried Out
- Analyzed the traditional physical register system in Hostel 1, Hostel 2, and the central Estate Office maintenance crew.
- Documented core system inefficiencies:
  - High lag time between issue reporting and maintenance crew dispatch.
  - Absence of a status tracking mechanism for students once a complaint is submitted.
  - Redundant duplicate tickets filed by multiple students for common infrastructure breakdowns (e.g., water purifiers, corridor lighting).
- Formulated the high-level functional specification for a unified web portal: **ResolveHub**.

### Technical Concepts & Learnings
- Learned the fundamentals of software requirement specification (SRS) and domain-driven design for educational institutions.
- Delineated user personas: *Student* (consumer/reporter) and *Administrator* (redressal authority/estate officer).

### Deliverables
- Functional requirements document outlining core entities, user stories, and campus jurisdiction boundaries.

---

## Day 02 · Tuesday, 23rd June 2026 *(Project Created)*

- **Module / Focus Area:** Technology Stack Evaluation & Project Initialization
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Git Repository Initialized

### Objectives
- Evaluate modern web frameworks and select an optimal technology stack.
- Initialize the official Git version control repository and set up the base Node.js runtime environment.

### Work Carried Out
- Evaluated MERN (MongoDB, Express.js, React, Node.js) vs Python/Django:
  - Chose MERN for its unified JavaScript/JSON ecosystem, non-blocking asynchronous event loop, and modular component architecture.
- Initialized the Git repository on the `main` branch.
- Generated the root `package.json` with initial project metadata (`resolvehub`).
- Installed core development tooling: `express` (v4), `nodemon` (v3) for automatic hot reload on code modifications, and configured `.gitignore` to prevent sensitive credentials and `node_modules` leakage.

### Technical Concepts & Learnings
- Node.js runtime environment architecture, CommonJS vs ES Modules (`"type": "module"`), and NPM package lifecycle management.
- Setting up clean repository hygiene from Day 1 to avoid committing environment secrets.

### Deliverables
- Initial repository commit with `package.json`, `.gitignore`, and basic Express server listening on `http://localhost:5001`.

---

## Day 03 · Wednesday, 24th June 2026

- **Module / Focus Area:** Campus Categorization & Entity-Relationship Modeling
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Schema Drafted

### Objectives
- Model the domain entities and specify categorization scopes covering all campus facilities at GNDEC.

### Work Carried Out
- Categorized campus operations into 6 actionable grievance streams:
  1. **Hostels & Accommodation:** Electrical, plumbing, furniture, and sanitation.
  2. **Mess & Food Services:** Food quality, meal timings, water filtration, and dining hygiene.
  3. **Academics & Classrooms:** Projectors, benches, audio systems, and departmental labs.
  4. **Central Library:** Air conditioning, quiet study zones, reading rooms, digital catalog access.
  5. **IT Infrastructure & CC Lab:** Campus Wi-Fi connectivity, workstation hardware, network routing.
  6. **Sports & Grounds:** Gymnasium equipment, athletic field maintenance.
- Designed Entity-Relationship (ER) models mapping relationships between `User` and `Complaint` entities.

### Technical Concepts & Learnings
- Database normalization vs embedded document patterns in NoSQL databases.
- Designing domain enumerations to enforce data integrity at both application and database layers.

### Deliverables
- Entity-relationship diagram and detailed data dictionary for `User` and `Complaint` documents.

---

## Day 04 · Thursday, 25th June 2026

- **Module / Focus Area:** Status Lifecycle State Machine & RESTful API Architecture
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Endpoints Specified

### Objectives
- Formulate the ticket lifecycle state machine and document RESTful API endpoint contracts.

### Work Carried Out
- Designed the strict three-tier lifecycle state machine:
  - **`Pending`:** Automatically assigned on submission; visible to both student and relevant department.
  - **`In Progress`:** Admin acknowledges receipt; staff/contractor dispatched with estimated turnaround.
  - **`Resolved`:** Repair confirmed by estate office; requires documented resolution remarks explaining corrective measures.
- Drafted the endpoint contracts:
  - `POST /api/auth/register`, `POST /api/auth/login`
  - `GET /api/complaints/my`, `POST /api/complaints`, `PUT /api/complaints/:id/upvote`
  - `GET /api/complaints/all`, `PUT /api/complaints/:id/status`

### Technical Concepts & Learnings
- Finite State Machine (FSM) concepts applied to business workflows.
- HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`), idempotency, and standard HTTP response status codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`).

### Deliverables
- Formal REST API specification sheet and state transition diagram.

---

## Day 05 · Friday, 26th June 2026

- **Module / Focus Area:** Express Server Boilerplate & Middleware Configuration
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Week 1 Milestone Met

### Objectives
- Build out the production-ready Express server foundation with essential security and parsing middleware.

### Work Carried Out
- Built `server.js` using ES Modules syntax:
  - Integrated `cors` middleware to allow secure cross-origin resource sharing between client and API server.
  - Configured `express.json()` and `express.urlencoded()` to parse JSON payloads.
  - Integrated `dotenv` to load environment variables from `.env`.
- Added a health-check endpoint (`GET /`) verifying server status.
- Implemented global error-handling middleware to intercept unhandled promise rejections and format standardized JSON error responses.

### Technical Concepts & Learnings
- Middleware pipelines in Express, execution order, `next()` callback mechanisms, and environment isolation (`development` vs `production`).

### Deliverables
- Functional Express backend skeleton running stably on port 5001 with environment variable support.

---

## Day 06 · Monday, 29th June 2026

- **Module / Focus Area:** MongoDB Atlas / Local Connection & Mongoose Setup
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Database Connected

### Objectives
- Establish a resilient database connection layer using Mongoose ODM with automated retry logic.

### Work Carried Out
- Installed `mongoose` (v7) and created `config/db.js`.
- Implemented `connectDB` async function connecting to `mongodb://localhost:27017/complaintSystem`.
- Added event listeners for `connected`, `error`, and `disconnected` events to handle socket drops.
- Configured connection pool settings for concurrent query throughput.

### Technical Concepts & Learnings
- Object Data Modeling (ODM) principles, connection pooling in MongoDB, asynchronous connection lifecycle, and process termination handling.

### Deliverables
- Database connection module tested and validated with MongoDB server.

---

## Day 07 · Tuesday, 30th June 2026

- **Module / Focus Area:** Mongoose Schema Development (`User` & `Complaint`)
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Schemas Compiled

### Objectives
- Code and compile the Mongoose schemas for `User` and `Complaint` entities with rigorous field validations.

### Work Carried Out
- Implemented `models/User.js`:
  - `name`: String, required, trimmed.
  - `email`: String, required, unique, lowercase, regex-validated for institutional domain.
  - `password`: String, required, minlength 6.
  - `rollNumber`: String, required, uppercase.
  - `department`: String (e.g., CSE, IT, ME, ECE, CE, EE).
  - `role`: String enum (`student`, `admin`), default `student`.
- Implemented `models/Complaint.js`:
  - `title`, `description`, `category`, `location`.
  - `status`: String enum (`Pending`, `In Progress`, `Resolved`), default `Pending`.
  - `student`: ObjectId referencing `User` model.
  - `upvotes`: Array of ObjectIds referencing `User` model.
  - `resolutionNotes`: String.
  - `timestamps: true` for automated `createdAt` and `updatedAt` tracking.

### Technical Concepts & Learnings
- Mongoose Schema types, field validation constraints, schema indexing (`unique: true`), and relational cross-referencing via `Schema.Types.ObjectId`.

### Deliverables
- `models/User.js` and `models/Complaint.js` fully implemented and verified against MongoDB collection creation.

---

## Day 08 · Wednesday, 1st July 2026

- **Module / Focus Area:** Password Security, Hashing & Student Registration API
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · User Registration Verified

### Objectives
- Implement secure password hashing and the student/admin registration controller.

### Work Carried Out
- Integrated `bcryptjs` for one-way cryptographic password hashing.
- Configured salt generation with 10 rounds (`bcrypt.genSalt(10)`).
- Developed `registerUser` controller in `routes/authRoutes.js`:
  - Validates that mandatory fields (`name`, `email`, `password`, `rollNumber`, `department`) are provided.
  - Queries database to prevent duplicate registration by email or roll number.
  - Supports administrative role assignment via institutional `adminKey` verification against `process.env.ADMIN_SECRET_KEY`.
  - Hashes password before saving user document to database.

### Technical Concepts & Learnings
- Cryptographic hashing vs symmetric encryption, rainbow table attack prevention through cryptographic salting, and secure credential handling.

### Deliverables
- Working `POST /api/auth/register` endpoint tested via Postman with automated 201 response.

---

## Day 09 · Thursday, 2nd July 2026

- **Module / Focus Area:** JWT Token Generation & User Authentication Endpoint
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Auth Tokens Functional

### Objectives
- Build JSON Web Token (JWT) generator and develop the secure user login controller.

### Work Carried Out
- Installed `jsonwebtoken` (v9).
- Created token generator function signing payloads containing `id` and `role` with `process.env.JWT_SECRET`, expiring in 30 days.
- Developed `loginUser` controller in `routes/authRoutes.js`:
  - Queries user by lowercase email.
  - Uses `bcrypt.compare(enteredPassword, user.password)` to verify credentials.
  - Returns sanitized user profile (excluding password hash) along with the signed JWT Bearer token upon successful verification.
  - Returns `401 Unauthorized` with clear messaging for invalid credentials.

### Technical Concepts & Learnings
- JWT structure (Header, Payload, Signature), HMAC SHA-256 signing algorithms, stateless authentication benefits, and token expiration strategies.

### Deliverables
- Working `POST /api/auth/login` endpoint delivering authenticated JWT tokens.

---

## Day 10 · Friday, 3rd July 2026

- **Module / Focus Area:** Authentication Guards & Role-Based Authorization Middleware
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Week 2 Milestone Met

### Objectives
- Implement Express middleware to protect private routes and restrict administrative actions.

### Work Carried Out
- Built `middleware/authMiddleware.js`:
  - `protect`: Extracts `Bearer <token>` from the HTTP `Authorization` header, verifies validity with `jwt.verify`, extracts user `id`, fetches user record from database (excluding password), and attaches it to `req.user`.
  - Handles token expiration, malformed headers, and missing tokens with appropriate HTTP 401 error payloads.
  - `adminOnly`: Checks `req.user.role === 'admin'`; returns `403 Forbidden` if a student attempts to invoke administrator-only endpoints.
- Conducted positive and negative security tests via Postman.

### Technical Concepts & Learnings
- Role-Based Access Control (RBAC), Bearer token extraction patterns, and interceptor architectures in backend middleware.

### Deliverables
- Robust `protect` and `adminOnly` route guards ready to protect complaint processing routes.

---

## Day 11 · Monday, 6th July 2026

- **Module / Focus Area:** Grievance Filing Endpoint (`POST /api/complaints`)
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Complaint Creation Verified

### Objectives
- Develop the core grievance filing endpoint allowing authenticated students to log campus problems.

### Work Carried Out
- Created `routes/complaintRoutes.js`.
- Implemented `createComplaint` controller:
  - Protected with `protect` middleware.
  - Extracts `title`, `description`, `category`, and `location` from `req.body`.
  - Performs input sanitization and validates category against the 6 permitted campus scopes.
  - Sets `student: req.user._id` automatically from the authenticated session.
  - Saves new complaint document with initial `status: 'Pending'` and empty `upvotes: []` array.

### Technical Concepts & Learnings
- Session-derived foreign key association vs client-submitted user IDs (preventing impersonation vulnerabilities).
- Input sanitization and payload validation.

### Deliverables
- Fully functioning `POST /api/complaints` route verified with multiple test student accounts.

---

## Day 12 · Tuesday, 7th July 2026

- **Module / Focus Area:** Student Personal Grievance History (`GET /api/complaints/my`)
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Student Query Verified

### Objectives
- Build endpoint allowing students to view their personal complaints history with chronological ordering.

### Work Carried Out
- Implemented `getMyComplaints` controller in `routes/complaintRoutes.js`:
  - Queries `Complaint.find({ student: req.user._id })`.
  - Applies sorting by newest first (`sort({ createdAt: -1 })`).
  - Populates referenced student information fields for client rendering.
- Added empty-state handling when a student has logged zero complaints.

### Technical Concepts & Learnings
- Mongoose indexing, query filtering by ObjectId, descending sort performance, and lean query optimization.

### Deliverables
- Working `GET /api/complaints/my` endpoint delivering filtered, sorted personal grievances.

---

## Day 13 · Wednesday, 8th July 2026

- **Module / Focus Area:** Community Upvoting Engine (`PUT /api/complaints/:id/upvote`)
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Upvoting Logic Verified

### Objectives
- Implement an atomic community upvoting engine allowing students to prioritize widespread campus problems.

### Work Carried Out
- Implemented `upvoteComplaint` controller in `routes/complaintRoutes.js`:
  - Retrieves target complaint by `req.params.id`.
  - Checks if `req.user._id` is already present in the `upvotes` array.
  - **Toggle Logic:**
    - If already upvoted: removes user ID from array (cancels upvote).
    - If not upvoted: pushes user ID into array (adds upvote).
  - Saves updated document and returns current upvote count to caller.

### Technical Concepts & Learnings
- Array manipulation operations in MongoDB (`$addToSet`, `$pull`), concurrency control, and optimistic frontend state management patterns.

### Deliverables
- Atomic `PUT /api/complaints/:id/upvote` toggle endpoint with duplicate vote prevention.

---

## Day 14 · Thursday, 9th July 2026

- **Module / Focus Area:** Administrative Master View & Filtering (`GET /api/complaints/all`)
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Admin Query Verified

### Objectives
- Develop administrative endpoint providing campus-wide issue oversight with multi-attribute query filtering.

### Work Carried Out
- Implemented `getAllComplaints` controller:
  - Guarded by both `protect` and `adminOnly` middleware.
  - Dynamically builds Mongoose query object based on optional query parameters:
    - Status filter: `?status=Pending`, `?status=In Progress`, `?status=Resolved`.
    - Category filter: `?category=Hostels`, `?category=Academics`, etc.
    - Search query matching title or location strings using case-insensitive regex (`$regex`, `$options: 'i'`).
  - Populates student details: `name`, `email`, `rollNumber`, and `department`.

### Technical Concepts & Learnings
- Dynamic query composition in Mongoose, regex search indexing, and query projection optimization.

### Deliverables
- Powerful `GET /api/complaints/all` administrative API supporting real-time multi-facet filtering.

---

## Day 15 · Friday, 10th July 2026

- **Module / Focus Area:** Status Workflow Transition & Resolution Remarks API
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Week 3 Milestone Met

### Objectives
- Build administrative status transition endpoint enforcing mandatory resolution remarks upon closure.

### Work Carried Out
- Developed `updateComplaintStatus` controller in `routes/complaintRoutes.js`:
  - Validates `status` parameter against allowed states (`Pending`, `In Progress`, `Resolved`).
  - Enforces business rule: If status is set to `Resolved`, `resolutionNotes` explaining the resolution action must be non-empty.
  - Updates status and remarks, saving the updated document with new `updatedAt` timestamp.
- Executed comprehensive integration test suite covering all 7 REST API endpoints via Postman.

### Technical Concepts & Learnings
- Business rule enforcement in REST controllers, data integrity validation, and API regression testing.

### Deliverables
- Completed, fully secured backend REST API suite ready for frontend client integration.

---

## Day 16 · Monday, 13th July 2026

- **Module / Focus Area:** React Client Initialization & Tailwind CSS Tooling
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Frontend Scaffolded

### Objectives
- Scaffold the single-page React frontend application using Vite and configure modern styling tooling.

### Work Carried Out
- Initialized frontend application using Vite with React 19 template.
- Configured `@tailwindcss/vite` plugin in `vite.config.js`.
- Configured local dev server proxy routing:
  - Proxied all `/api` requests to `http://localhost:5001`.
- Installed essential client libraries:
  - `react-router-dom` (v7) for client-side SPA routing.
  - `axios` (v1) for HTTP communications.
  - `lucide-react` for modern icon components.
  - `react-toastify` for accessible toast alerts.

### Technical Concepts & Learnings
- Vite build architecture, ES module-based development server, dev server reverse proxies, and Tailwind CSS utility-first styling.

### Deliverables
- Clean React + Vite client running on `http://localhost:5173` with instant Hot Module Replacement (HMR).

---

## Day 17 · Tuesday, 14th July 2026

- **Module / Focus Area:** Axios Client, Interceptors & Global Authentication Context
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Auth Context Working

### Objectives
- Establish centralized Axios API instance and develop React Context for global authentication state.

### Work Carried Out
- Created `src/api/api.js`:
  - Created pre-configured Axios instance with `baseURL: '/api'`.
  - Added request interceptor: retrieves `userInfo` from `localStorage` and automatically attaches `Authorization: Bearer <token>` to outgoing requests.
- Developed `src/context/AuthContext.jsx`:
  - Manages `userInfo`, `login`, `register`, and `logout` actions.
  - Synchronizes user session with browser `localStorage`.
- Developed `src/context/ThemeContext.jsx` for persistent Light/Dark mode state.

### Technical Concepts & Learnings
- React Context API, custom hooks (`useAuth`, `useTheme`), HTTP interceptors, token persistence, and hydration handling.

### Deliverables
- Global authentication and theme state management operational across the component tree.

---

## Day 18 · Wednesday, 15th July 2026

- **Module / Focus Area:** Responsive Navigation, Route Guards & Landing Page
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Navigation Operational

### Objectives
- Build responsive top navigation bar, client-side route protection, and landing page introduction.

### Work Carried Out
- Implemented `src/components/Navbar.jsx`:
  - Institutional branding with official GNDEC crest and ResolveHub identity.
  - Conditional navigation items based on user role (`Student Dashboard` vs `Admin Console`).
  - Profile menu with logout action and theme toggle button.
  - Mobile hamburger slide-out drawer.
- Implemented `src/components/ProtectedRoute.jsx` preventing unauthorized URL access.
- Developed introduction page (`src/pages/Home.jsx`) highlighting campus grievance redressal features and live status tracker preview.

### Technical Concepts & Learnings
- Client-side routing guards, declarative navigation with `react-router-dom`, conditional UI rendering, and responsive viewport design.

### Deliverables
- Responsive header navigation and protected route boundaries for students and administrators.

---

## Day 19 · Thursday, 16th July 2026

- **Module / Focus Area:** Student Portal Dashboard & Complaint Cards
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Student View Functional

### Objectives
- Develop student dashboard featuring KPI summary metrics and interactive grievance cards.

### Work Carried Out
- Implemented `src/pages/UserDashboard.jsx`:
  - Built 4 KPI metric cards: *Total Logged*, *In Progress*, *Resolved*, and *Resolution Rate %*.
  - Fetches student issues via `GET /api/complaints/my`.
- Built `src/components/ComplaintCard.jsx`:
  - Status badge with color-coded tokens (`Pending` amber, `In Progress` blue, `Resolved` emerald).
  - Category tag, location indicator, relative time formatting, and administrative resolution note box.
  - Interactive upvote button with optimistic local state update for instantaneous user feedback.

### Technical Concepts & Learnings
- Optimistic UI updates, component decomposition, metric computation, and accessible color-contrast badges.

### Deliverables
- Interactive student dashboard rendering real-time personal complaints and upvote counts.

---

## Day 20 · Friday, 17th July 2026

- **Module / Focus Area:** Complaint Filing Modal & Form Validation
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Week 4 Milestone Met

### Objectives
- Construct modal dialogue and grievance registration form with client-side validation.

### Work Carried Out
- Developed reusable modal component (`src/components/ui/Modal.jsx`) featuring animated backdrop, ESC key listener, and focus trapping.
- Implemented grievance filing form:
  - Text input for Issue Title (with character limit counter).
  - Category select dropdown mapping the 6 GNDEC campus zones.
  - Specific location input (e.g. "Hostel 1, Room 214" or "CC Lab Row 3").
  - Detailed issue description textarea.
- Integrated `react-toastify` delivering instant feedback on successful submission and automatic list refreshing.

### Technical Concepts & Learnings
- Controlled form components in React, modal accessibility, keyboard interaction handling, and asynchronous form submission.

### Deliverables
- Intuitive, frictionless complaint logging modal verified end-to-end with backend database.

---

## Day 21 · Monday, 20th July 2026

- **Module / Focus Area:** Administrator Redressal Console & Status Management
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Admin Console Operational

### Objectives
- Build comprehensive administrative console with status filtering, keyword search, and resolution workflow.

### Work Carried Out
- Implemented `src/pages/AdminDashboard.jsx`:
  - Campus overview statistics: Total tickets, pending backlog, active maintenance tasks, and completed resolutions.
  - Segmented control tabs filtering by status (`All`, `Pending`, `In Progress`, `Resolved`).
  - Dropdown filtering by department/campus category.
  - Fast search bar matching ticket title, location, or student roll number.
- Built status update action menu:
  - Single-click transition to `In Progress`.
  - Resolution modal requiring documented administrative remarks before marking an issue `Resolved`.

### Technical Concepts & Learnings
- Complex client-side state filtering, memoized search computations, and administrative audit trails.

### Deliverables
- Fully functional administrator dashboard allowing rapid issue triage and status updating.

---

## Day 22 · Tuesday, 21st July 2026 *(Phase 1 Completion)*

- **Module / Focus Area:** End-to-End System Testing, Performance Audit & Final Submission
- **Working Hours:** 09:00 AM – 05:00 PM (8 Hours)
- **Status / Verification:** Completed · Project Approved & Signed Off

### Objectives
- Conduct full lifecycle regression testing, cross-browser compatibility audit, and prepare training documentation.

### Work Carried Out
- Executed full lifecycle user journeys:
  1. Student registration with institutional ID and secure login.
  2. Filing a grievance (Hostel plumbing issue) with specific location tags.
  3. Upvoting the ticket from a secondary peer student account.
  4. Administrator authentication and triage in the Admin Console.
  5. Status transition to `In Progress`, followed by marking `Resolved` with resolution remarks.
  6. Instant reflection of resolution remarks on student dashboard.
- Conducted responsiveness audit across mobile (375px), tablet (768px), and desktop (1280px+).
- Compiled project README, environment configurations, and completed industrial training documentation.

### Technical Concepts & Learnings
- End-to-end integration testing methodology, browser layout debugging, performance profiling, and project reporting.

### Deliverables
- Fully working, verified **ResolveHub** application, comprehensive daily diary submission, and finalized project repository.

---

**Student Name:** Gurasees Singh Kohli  
**Department:** Computer Science & Engineering  
**Institution:** Guru Nanak Dev Engineering College (GNDEC), Ludhiana  
**Project:** ResolveHub – Smart Campus Complaint Management System  
**Duration:** 22nd June 2026 – 21st July 2026  

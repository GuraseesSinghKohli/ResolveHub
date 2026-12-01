import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Clock,
  Layers,
  Building,
  Wifi,
  BookOpen,
  Phone,
  Mail,
  MapPin,
  FilePlus2,
  ArrowBigUp,
  SearchCheck,
  Utensils,
  Bus,
  FileCheck2,
  MoreHorizontal,
  Bell,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/Button.jsx';
import { StatusBadge } from '../components/ComplaintCard.jsx';

const QUICK_SERVICES = [
  {
    title: 'Submit Grievance',
    desc: 'Log issue with photos or video',
    icon: FilePlus2,
    to: '/dashboard',
  },
  {
    title: 'Upvote Issues',
    desc: 'Escalate shared campus problems',
    icon: ArrowBigUp,
    to: '/dashboard',
  },
  {
    title: 'Track Redressal',
    desc: 'Inspect live audit timeline',
    icon: SearchCheck,
    to: '/dashboard',
  },
  {
    title: 'Admin Console',
    desc: 'Departmental triage & closure',
    icon: ShieldCheck,
    to: '/admin',
  },
];

const CAMPUS_CELLS = [
  { name: 'Hostel & Mess', desc: 'Water, electricity, dining & rooms', icon: Utensils },
  { name: 'Academics & Examination', desc: 'Timetables, results & labs', icon: BookOpen },
  { name: 'Library & Study Spaces', desc: 'Reading halls, Wi-Fi & power', icon: Layers },
  { name: 'Campus Facilities & Civil', desc: 'Classrooms, projectors & civil works', icon: Building },
  { name: 'IT Services & WiFi', desc: 'Campus network, portals & labs', icon: Wifi },
  { name: 'Security & Transport', desc: 'Lighting, gates, parking & buses', icon: Bus },
  { name: 'General Administration', desc: 'Certificates, IDs & office desks', icon: FileCheck2 },
  { name: 'Other Campus Issues', desc: 'Miscellaneous & cross-unit matters', icon: MoreHorizontal },
];

const LIVE_BULLETINS = [
  {
    id: 'TKT-0002',
    title: 'Frequent Wi-Fi Disconnections in Central Library 1st Floor',
    category: 'IT Services & WiFi',
    status: 'In Progress',
    priority: 'Urgent',
    upvotes: 6,
    note: 'Network admin dispatched technician; AP-LIB-102 channels being re-tuned.',
    time: 'Updated today',
  },
  {
    id: 'TKT-0004',
    title: 'Streetlights Non-Functional Near Girls Hostel Gate & Parking',
    category: 'Security & Transport',
    status: 'Pending',
    priority: 'High',
    upvotes: 5,
    note: 'Escalated to High Priority by student upvotes; awaiting electrical crew.',
    time: 'Logged yesterday',
  },
  {
    id: 'TKT-0001',
    title: 'Low Water Pressure in Hostel 4 Second Floor Bathrooms',
    category: 'Hostel & Mess',
    status: 'Resolved',
    priority: 'High',
    upvotes: 3,
    note: 'Overhead booster pump air blockage cleared and pressure regulator replaced.',
    time: 'Resolved 2d ago',
  },
  {
    id: 'TKT-0005',
    title: 'Insufficient Power Sockets in Reading Hall Wing B',
    category: 'Library & Study Spaces',
    status: 'Pending',
    priority: 'High',
    upvotes: 3,
    note: 'Queued for Estate Office electrical inspection.',
    time: 'Logged 2d ago',
  },
];

const Home = () => {
  const { userInfo } = useAuth();
  const portalPath = userInfo
    ? userInfo.role === 'admin'
      ? '/admin'
      : '/dashboard'
    : '/login';

  return (
    <div className="space-y-10 sm:space-y-14 py-4 sm:py-6">
      {/* Institutional Utility & Announcement Strip (inspired by sbs.ac.in top bar) */}
      <div className="rounded-2xl bg-[var(--nav-bg)] text-[var(--nav-text)] border border-[var(--nav-border)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="inline-flex items-center gap-2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-mint)]" />
            GNDEC Central Grievance Redressal Cell
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[var(--nav-text-secondary)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
            Gill Park, Ludhiana · Est. 1956
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[var(--nav-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
            redressal@gndec.ac.in
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
            +91-161-5064501
          </span>
        </div>
      </div>

      {/* Institutional Banner Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-card)] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Institutional Copy */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-[var(--border-color)] shadow-2xs shrink-0">
                  <img
                    src="/gndec_logo.png"
                    alt="Guru Nanak Dev Engineering College Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)] font-heading leading-tight">
                    Guru Nanak Dev Engineering College
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    An Autonomous Institution · AICTE Approved · Ludhiana
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12] font-heading text-balance">
                Official Student Grievance &amp; Campus Redressal Portal
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                Report hostel, academic, library, or infrastructure issues with photo and video
                evidence. Fellow students upvote shared problems to escalate priority, while
                administrators publish verified resolution updates on an open audit timeline.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to={portalPath}>
                  <Button
                    size="lg"
                    variant="primary"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    {userInfo
                      ? userInfo.role === 'admin'
                        ? 'Open Admin Console'
                        : 'Open Student Dashboard'
                      : 'Sign In to Grievance Portal'}
                  </Button>
                </Link>
                <a
                  href="#campus-bulletin"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[var(--text-primary)] bg-[var(--surface-secondary)] hover:bg-[var(--border-color)] transition"
                >
                  View Live Bulletin
                </a>
              </div>
            </div>

            {/* Institutional Quick-Fact Strip */}
            <div className="pt-6 border-t border-[var(--border-color)] grid grid-cols-3 gap-4">
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] font-heading tabular-nums">
                  8 Cells
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Dedicated campus routing
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] font-heading tabular-nums">
                  3 Stages
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Audited ticket lifecycle
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] font-heading tabular-nums">
                  Upvote
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Community priority boost
                </div>
              </div>
            </div>
          </div>

          {/* Right Full-Height Campus Visual */}
          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[var(--nav-bg)]">
            <img
              src="/gndec_campus.jpg"
              alt="Guru Nanak Dev Engineering College Main Campus Building"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-[11px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-mint)]" />
                <span>Main Administrative Block · Gill Park</span>
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                Direct digital escalation from students to Estate Office, Hostel Wardens, IT Cell,
                and Examination Branch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick University Portal Services Bar (inspired by sbs.ac.in quick links) */}
      <section aria-label="Quick portal services">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.title}
                to={userInfo ? svc.to : '/login'}
                className="group p-4 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--action-primary)] transition flex items-center gap-3.5 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-secondary)] text-[var(--text-primary)] flex items-center justify-center shrink-0 group-hover:bg-[var(--action-primary)] transition">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                    {svc.title}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] truncate">
                    {svc.desc}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 transition shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Split Main Area: Live Notice / Bulletin Board + Institutional Charter (inspired by sbs.ac.in split grid) */}
      <section id="campus-bulletin" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Campus Grievance Notice Board */}
        <div className="lg:col-span-7 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
          <div className="px-5 py-4 bg-[var(--nav-bg)] text-[var(--nav-text)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-[var(--accent-mint)]" />
              <h2 className="text-sm sm:text-base font-bold font-heading">
                Active Campus Grievance Bulletin
              </h2>
            </div>
            <Link
              to={portalPath}
              className="text-xs font-semibold text-[var(--accent-mint)] hover:underline"
            >
              Open Full Feed →
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {LIVE_BULLETINS.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:px-5 hover:bg-[var(--surface-secondary)]/35 transition space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] shrink-0">
                      #{item.id}
                    </span>
                    <h3 className="text-sm font-bold text-[var(--text-primary)] truncate">
                      {item.title}
                    </h3>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.note}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] pt-0.5">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[var(--text-primary)]">{item.category}</span>
                    <span>·</span>
                    <span
                      className={`font-semibold ${
                        item.priority === 'Urgent'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {item.priority} Priority
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)]">
                      <ArrowBigUp className="w-3.5 h-3.5 text-[var(--action-primary)]" />
                      {item.upvotes} upvotes
                    </span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Redressal Charter & Lifecycle */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
            <div className="h-40 relative bg-[var(--nav-bg)]">
              <img
                src="/gndec1.jpeg"
                alt="GNDEC Campus Grounds"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <h2 className="text-base font-bold font-heading">
                  Institutional Redressal Charter
                </h2>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Every grievance submitted with a verified <span className="font-mono text-[var(--text-primary)]">@gndec.ac.in</span> account
                is routed directly to the concerned campus cell with an immutable audit trail.
                Issues gaining 3+ student upvotes automatically escalate to{' '}
                <strong className="text-[var(--text-primary)]">High Priority</strong>, and 6+
                upvotes to <strong className="text-[var(--text-primary)]">Urgent</strong>.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 text-xs">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-400 font-mono font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">Under Review</div>
                    <div className="text-[var(--text-secondary)]">
                      Logged with category, location details, and optional photo/video proof.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <span className="w-6 h-6 rounded-lg bg-[#C4B5FD]/25 text-[#5B21B6] dark:text-[#C4B5FD] font-mono font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">In Progress</div>
                    <div className="text-[var(--text-secondary)]">
                      Maintenance crew or department officer assigned with live status notes.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <span className="w-6 h-6 rounded-lg bg-[#7CE3C3]/25 text-[#0A5C43] dark:text-[#7CE3C3] font-mono font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">Resolved</div>
                    <div className="text-[var(--text-secondary)]">
                      Verified closure summary recorded permanently in the audit history.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Redressal Cells Directory */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[var(--border-color)] pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] font-heading">
              Campus Redressal Cells &amp; Categories
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Select the relevant campus unit—or choose Other—when filing your grievance.
            </p>
          </div>
          <Link to={portalPath} className="text-xs font-semibold text-[var(--text-primary)] hover:underline">
            File a Grievance →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CAMPUS_CELLS.map((cell) => {
            const Icon = cell.icon;
            return (
              <div
                key={cell.name}
                className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--surface-secondary)] text-[var(--text-primary)] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                    {cell.name}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                    {cell.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="rounded-2xl bg-[var(--nav-bg)] text-[var(--nav-text)] border border-[var(--nav-border)] p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <img src="/gndec_logo.png" alt="GNDEC" className="w-7 h-7 rounded bg-white p-0.5 object-contain" />
              <span className="text-sm font-bold font-heading">
                ResolveHub · GNDEC
              </span>
            </div>
            <p className="text-[var(--nav-text-secondary)] leading-relaxed">
              Central Student Grievance Redressal &amp; Issue Tracking Portal for Guru Nanak Dev
              Engineering College, Ludhiana.
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-sm font-heading">Portal Access</div>
            <ul className="space-y-1.5 text-[var(--nav-text-secondary)]">
              <li>
                <Link to="/login" className="hover:text-[var(--accent-mint)] transition">
                  Student &amp; Admin Sign In
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[var(--accent-mint)] transition">
                  Student Grievance Feed
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[var(--accent-mint)] transition">
                  Administrator Redressal Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-sm font-heading">Campus Address</div>
            <p className="text-[var(--nav-text-secondary)] leading-relaxed">
              Guru Nanak Dev Engineering College<br />
              Gill Park, Gill Road, Ludhiana, Punjab 141006<br />
              Helpline: +91-161-5064501 · redressal@gndec.ac.in
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

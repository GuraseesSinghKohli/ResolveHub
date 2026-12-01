import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  Building,
  Wifi,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { StatusBadge } from '../components/ComplaintCard.jsx';

const Home = () => {
  const { userInfo } = useAuth();

  const features = [
    {
      icon: ShieldCheck,
      title: 'Role-Scoped Portals',
      desc: 'Dedicated consoles for Students and Campus Administrators with institutional credential security and lifecycle controls.',
      badge: 'Security',
    },
    {
      icon: Layers,
      title: 'Transparent Redressal',
      desc: 'Every complaint moves through strict lifecycle states: Under Review → In Progress → Resolved with resolution notes.',
      badge: 'Audit Trail',
    },
    {
      icon: Clock,
      title: 'Full Status Timeline',
      desc: 'Chronological timeline of all admin status updates, notes, and resolution outcomes visible to students.',
      badge: 'Real-Time',
    },
    {
      icon: Building,
      title: 'Campus-Wide Coverage',
      desc: 'Categorized routing for Hostels, Mess, Academics, Library, Labs, IT Infrastructure & Sports facilities.',
      badge: 'GNDEC Scope',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 py-4 sm:py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white via-white to-[#F2F7F5] dark:from-[#1B2027] dark:via-[#1B2027] dark:to-[#161A20] border border-[var(--border-color)] p-6 sm:p-12 shadow-xs">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#7CE3C3]/10 dark:bg-[#7CE3C3]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#C4B5FD]/10 dark:bg-[#C4B5FD]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-[var(--surface-secondary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-secondary)] shadow-2xs backdrop-blur-xs">
              <img src="/gndec_logo.png" alt="GNDEC" className="w-4 h-4 object-contain" />
              <span>ResolveHub · Guru Nanak Dev Engineering College</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15] font-heading">
              Student Grievance & Issue Resolution{' '}
              <span className="text-[var(--text-secondary)] font-normal">Simplified.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              One unified platform that fixes fragmented campus problem reporting for GNDEC students.
              Submit complaints, monitor resolution milestones in real time, and receive verified administrative updates.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {userInfo ? (
                <Link to={userInfo.role === 'admin' ? '/admin' : '/dashboard'}>
                  <Button size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Go to {userInfo.role === 'admin' ? 'Admin Console' : 'Student Dashboard'}
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Sign In with Institutional ID
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-md bg-[var(--surface-secondary)]/30 group">
              <img
                src="/gndec_campus.jpg"
                alt="Guru Nanak Dev Engineering College Main Campus Building"
                className="w-full h-64 sm:h-72 lg:h-84 object-cover object-center transition-transform duration-500 group-hover:scale-102"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
              
              {/* Top status indicator pill */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7CE3C3] animate-pulse" />
                <span>Gill Park, Ludhiana</span>
              </div>

              {/* Bottom metadata strip */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-1.5 font-medium">
                  <Building className="w-3.5 h-3.5 text-[#7CE3C3]" />
                  <span className="drop-shadow-xs">GNDEC Central Campus</span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white font-medium">
                  Est. 1956
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview Activity Bar */}
        <div className="mt-8 pt-8 border-t border-[var(--border-color)] relative z-10">
          <div className="text-xs font-semibold text-[var(--text-muted)] mb-3 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Recent Verified Campus Redressals</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] hover:border-[var(--action-primary)]/40 transition-all space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] shrink-0">
                    #TKT-8942
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)] truncate">Hostel 1 Water Pressure</span>
                </div>
                <StatusBadge status="Resolved" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                Booster pump in Block B replaced by estate office maintenance crew.
              </p>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 pt-1 border-t border-[var(--border-color)]/50">
                <Building className="w-3 h-3 text-[var(--text-muted)]" />
                <span>Hostel · Resolved 2h ago</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] hover:border-[var(--action-primary)]/40 transition-all space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] shrink-0">
                    #TKT-8935
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)] truncate">Central Library AC</span>
                </div>
                <StatusBadge status="In Progress" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                HVAC vendor technician dispatched for coolant replacement.
              </p>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 pt-1 border-t border-[var(--border-color)]/50">
                <Building className="w-3 h-3 text-[var(--text-muted)]" />
                <span>Facilities · Updated 4h ago</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-[var(--surface-secondary)]/50 border border-[var(--border-color)] hover:border-[var(--action-primary)]/40 transition-all space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] shrink-0">
                    #TKT-8921
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)] truncate">CC Lab 2 Projector</span>
                </div>
                <StatusBadge status="Pending" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                HDMI connector faulty in workstation row 3.
              </p>
              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 pt-1 border-t border-[var(--border-color)]/50">
                <Building className="w-3 h-3 text-[var(--text-muted)]" />
                <span>Academics · Logged today</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Built for GNDEC Campus Redressal
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Designed for clear accountability, rapid response times, and zero dropped complaints.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card key={idx} hover className="p-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7CE3C3]/15 text-[#0A5C43] dark:text-[#7CE3C3] flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {feat.badge}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;

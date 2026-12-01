import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Clock,
  Layers,
  Building,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { StatusBadge } from '../components/ComplaintCard.jsx';

const Home = () => {
  const { userInfo } = useAuth();

  const features = [
    {
      icon: ShieldCheck,
      title: 'Role-scoped access',
      desc: 'Separate consoles for students and campus administrators using institutional GNDEC credentials.',
    },
    {
      icon: Layers,
      title: 'Structured redressal',
      desc: 'Each grievance moves through Under Review, In Progress, and Resolved with an official resolution note.',
    },
    {
      icon: Clock,
      title: 'Audit timeline',
      desc: 'Chronological record of every status change and administrative note attached to the ticket.',
    },
    {
      icon: Building,
      title: 'Campus-wide routing',
      desc: 'Covers hostels, mess, academics, central library, IT & Wi-Fi, security, transport, and general issues.',
    },
  ];

  return (
    <div className="space-y-12 py-6 sm:py-8">
      {/* Hero Section */}
      <section className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <img src="/gndec_logo.png" alt="GNDEC" className="w-4 h-4 object-contain" />
              <span>Guru Nanak Dev Engineering College · Ludhiana</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.15]">
              Campus grievance reporting and resolution for GNDEC
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              Submit hostel, academic, or facility issues with photo or video evidence, upvote shared campus problems to raise priority, and track every administrative update in one ledger.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {userInfo ? (
                <Link to={userInfo.role === 'admin' ? '/admin' : '/dashboard'}>
                  <Button size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}>
                    Open {userInfo.role === 'admin' ? 'Admin Console' : 'Student Dashboard'}
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}>
                    Sign in with institutional ID
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface-secondary)]">
              <img
                src="/gndec_campus.jpg"
                alt="Guru Nanak Dev Engineering College Main Campus Building"
                className="w-full h-64 sm:h-72 lg:h-80 object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-2 font-medium">
                  <Building className="w-4 h-4" strokeWidth={1.5} />
                  <span>GNDEC Central Campus · Gill Park</span>
                </div>
                <span className="font-mono text-[11px] text-white/85">
                  Est. 1956
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview Activity Bar */}
        <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
          <div className="text-xs font-medium text-[var(--text-muted)] mb-3">
            Recent campus redressals
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[var(--page-bg)] border border-[var(--border-color)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                    #TKT-8942
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)] truncate">Hostel 1 Water Pressure</span>
                </div>
                <StatusBadge status="Resolved" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                Booster pump in Block B replaced by estate office maintenance crew.
              </p>
              <div className="text-[11px] font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                Hostel · Resolved 2h ago
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--page-bg)] border border-[var(--border-color)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                    #TKT-8935
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)] truncate">Central Library AC</span>
                </div>
                <StatusBadge status="In Progress" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                HVAC vendor technician dispatched for coolant replacement.
              </p>
              <div className="text-[11px] font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                Facilities · Updated 4h ago
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--page-bg)] border border-[var(--border-color)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                    #TKT-8921
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)] truncate">CC Lab 2 Projector</span>
                </div>
                <StatusBadge status="Pending" />
              </div>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                HDMI connector faulty in workstation row 3.
              </p>
              <div className="text-[11px] font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                Academics · Logged today
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="max-w-xl space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
            Built for GNDEC campus redressal
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Clear accountability, priority escalation by student votes, and a complete audit trail.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card key={idx} className="p-5">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--surface-secondary)] text-[var(--text-secondary)] flex items-center justify-center border border-[var(--border-color)]">
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[var(--text-primary)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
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

import React, { useState } from 'react';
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

const CAMPUS_PHOTOS = [
  {
    src: '/gndec_campus.jpg',
    alt: 'Guru Nanak Dev Engineering College Main Campus Building',
  },
  {
    src: '/gndec1.jpeg',
    alt: 'Guru Nanak Dev Engineering College Campus View',
  },
];

const Home = () => {
  const { userInfo } = useAuth();
  const [activePhoto, setActivePhoto] = useState(0);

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
    <div className="space-y-12 pb-10">
      {/* Full-Bleed Campus Hero */}
      <section className="relative w-screen left-1/2 -translate-x-1/2 min-h-[500px] sm:min-h-[560px] flex items-center justify-center overflow-hidden border-b border-[var(--border-color)]">
        <img
          src={CAMPUS_PHOTOS[activePhoto].src}
          alt={CAMPUS_PHOTOS[activePhoto].alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Institutional Teal + Graphite Scrim */}
        <div className="absolute inset-0 bg-[#113D3A]/75" />
        <div className="absolute inset-0 bg-[#18181B]/35" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-white/90">
            <img src="/gndec_logo.png" alt="GNDEC" className="w-4 h-4 object-contain bg-white rounded-sm p-0.5" />
            <span>Guru Nanak Dev Engineering College · Gill Park, Ludhiana</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1]">
              Student Grievance Portal
              <span className="block text-[#2DD4BF] mt-1">
                Built for GNDEC
              </span>
            </h1>
            <div className="w-48 h-0.5 bg-[#2DD4BF]/75 mx-auto" />
          </div>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl mx-auto">
            Report hostel, academic, or facility issues with photo or video evidence for{' '}
            <span className="text-[#2DD4BF] font-medium">priority-ranked resolution</span>{' '}
            and transparent administrative tracking.
          </p>

          <div className="pt-2 flex justify-center">
            {userInfo ? (
              <Link to={userInfo.role === 'admin' ? '/admin' : '/dashboard'}>
                <Button
                  size="lg"
                  className="bg-[#2DD4BF] text-[#121316] hover:bg-[#5EEAD4] font-semibold px-6"
                  rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
                >
                  Open {userInfo.role === 'admin' ? 'Admin Console' : 'Student Dashboard'}
                </Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button
                  size="lg"
                  className="bg-[#2DD4BF] text-[#121316] hover:bg-[#5EEAD4] font-semibold px-6"
                  rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
                >
                  Sign in with institutional ID
                </Button>
              </Link>
            )}
          </div>

          {/* Campus Photo Switcher Dots */}
          <div className="pt-4 flex items-center justify-center gap-2">
            {CAMPUS_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActivePhoto(idx)}
                aria-label={`Show campus photo ${idx + 1}`}
                className={`h-1.5 rounded-full transition-[width,background-color] cursor-pointer ${
                  activePhoto === idx ? 'w-6 bg-[#2DD4BF]' : 'w-2 bg-white/45 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Live Preview Activity Bar */}
      <section className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-color)] p-6">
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

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  ShieldCheck,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
  Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { Badge } from './ui/Badge.jsx';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = userInfo?.role === 'admin';

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--nav-bg)]/95 backdrop-blur-md border-b border-[var(--nav-border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white p-1 border border-[var(--nav-border)] flex items-center justify-center shadow-xs overflow-hidden transition-transform group-hover:scale-105">
              <img
                src="/gndec_logo.png"
                alt="GNDEC Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold tracking-tight text-[var(--nav-text)] text-base">
                ResolveHub
                <Badge
                  variant={isAdmin ? 'warning' : 'primary'}
                  size="sm"
                  className="font-mono text-[10px] px-1.5 py-0"
                >
                  {isAdmin ? 'ADMIN' : 'GNDEC'}
                </Badge>
              </div>
              <p className="text-[11px] text-[var(--nav-text-secondary)] font-normal leading-none mt-0.5">
                Guru Nanak Dev Engineering College Redressal Portal
              </p>
            </div>
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Quick theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)] transition cursor-pointer"
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-[#7CE3C3]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--nav-text-secondary)]" />
              )}
            </button>

            {userInfo ? (
              <div className="flex items-center gap-3">
                {/* Navigation Links */}
                {isAdmin ? (
                  <Link
                    to="/admin"
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg transition ${location.pathname === '/admin'
                      ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] font-semibold shadow-xs'
                      : 'text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)]'
                      }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span className="hidden sm:inline">Admin Console</span>
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg transition ${location.pathname === '/dashboard'
                      ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] font-semibold shadow-xs'
                      : 'text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)]'
                      }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden sm:inline">Student Dashboard</span>
                  </Link>
                )}

                {/* User Info Chip */}
                <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-[var(--nav-hover)]/70 border border-[var(--nav-border)]">
                  <div className="w-7 h-7 rounded-lg bg-[var(--nav-border)] flex items-center justify-center font-bold text-xs text-[var(--nav-text)] font-mono">
                    {userInfo.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-xs font-semibold text-[var(--nav-text)]">
                      {userInfo.name}
                    </div>
                    <div className="text-[10px] text-[var(--nav-text-secondary)] capitalize">
                      {userInfo.role === 'admin' ? 'GNDEC Admin' : 'Student'}
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg text-rose-400 hover:bg-rose-950/30 transition cursor-pointer"
                  title="Sign out of ResolveHub"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl bg-[var(--action-primary)] text-[var(--action-primary-text)] hover:bg-[var(--action-primary-hover)] transition shadow-xs"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

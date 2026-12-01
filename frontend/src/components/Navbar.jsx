import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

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
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white p-1 border border-[var(--nav-border)] flex items-center justify-center overflow-hidden">
              <img
                src="/gndec_logo.png"
                alt="GNDEC Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 font-semibold text-[var(--nav-text)] text-base leading-tight">
                <span>ResolveHub</span>
                <span className="font-mono text-[11px] font-normal text-[var(--nav-text-secondary)]">
                  {isAdmin ? 'Admin' : 'GNDEC'}
                </span>
              </div>
              <p className="text-[11px] text-[var(--nav-text-secondary)] font-normal leading-none mt-1">
                Guru Nanak Dev Engineering College Redressal Portal
              </p>
            </div>
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Quick theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)] transition-colors cursor-pointer"
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? (
                <Sun className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>

            {userInfo ? (
              <div className="flex items-center gap-2">
                {/* Navigation Links */}
                {isAdmin ? (
                  <Link
                    to="/admin"
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${location.pathname === '/admin'
                      ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]'
                      : 'text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)]'
                      }`}
                  >
                    <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                    <span className="hidden sm:inline">Admin Console</span>
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${location.pathname === '/dashboard'
                      ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]'
                      : 'text-[var(--nav-text-secondary)] hover:text-[var(--nav-text)] hover:bg-[var(--nav-hover)]'
                      }`}
                  >
                    <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />
                    <span className="hidden sm:inline">Student Dashboard</span>
                  </Link>
                )}

                {/* User Info Chip */}
                <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[var(--nav-hover)] border border-[var(--nav-border)]">
                  <div className="w-6 h-6 rounded-md bg-[var(--nav-border)] flex items-center justify-center font-medium text-xs text-[var(--nav-text)] font-mono">
                    {userInfo.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-xs font-medium text-[var(--nav-text)]">
                      {userInfo.name}
                    </div>
                    <div className="text-[10px] text-[var(--nav-text-secondary)]">
                      {userInfo.role === 'admin' ? 'GNDEC Admin' : 'Student'}
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg text-[var(--nav-text-secondary)] hover:text-rose-700 dark:hover:text-rose-300 hover:bg-[var(--nav-hover)] transition-colors cursor-pointer"
                  title="Sign out of ResolveHub"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg text-[var(--nav-text)] hover:bg-[var(--nav-hover)] transition-colors"
                >
                  Sign in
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

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  User,
} from 'lucide-react';
import API from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/Button.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, userInfo } = useAuth();
  const navigate = useNavigate();

  if (userInfo) {
    navigate(userInfo.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.warning('Please enter both your email address and password');
      return;
    }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data);
      toast.success(`Signed in as ${data.name}`);
      navigate(data.role === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-xl bg-white p-1.5 border border-[var(--border-color)] flex items-center justify-center mx-auto overflow-hidden">
            <img
              src="/gndec_logo.png"
              alt="GNDEC Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            Sign in to ResolveHub
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Use your GNDEC institutional account
          </p>
        </div>

        {/* Auth Card */}
        <div className="p-6 sm:p-8 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)] space-y-5">
          <form onSubmit={submitHandler} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="login-email"
                className="text-xs font-medium text-[var(--text-primary)]"
              >
                Campus email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" strokeWidth={1.5} />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="rollno@gndec.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--page-bg)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--focus-ring)] focus:ring-1 focus:ring-[var(--focus-ring)] transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="text-xs font-medium text-[var(--text-primary)]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" strokeWidth={1.5} />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[var(--page-bg)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--focus-ring)] focus:ring-1 focus:ring-[var(--focus-ring)] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer p-0.5 rounded focus:outline-none focus:ring-1 focus:ring-[var(--focus-ring)]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={1.5} /> : <Eye className="w-4 h-4" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={loading}
              loadingText="Verifying credentials"
              rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
            >
              Sign in
            </Button>
          </form>

          {/* Quick Fill Demo Accounts */}
          <div className="pt-4 border-t border-[var(--border-color)] space-y-2.5">
            <div className="text-xs font-medium text-[var(--text-muted)] text-center">
              Demo accounts
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('student@gndec.ac.in', 'password123')}
                className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--page-bg)] hover:bg-[var(--surface-secondary)] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                  <User className="w-4 h-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  <span>Student demo</span>
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1 truncate">
                  student@gndec.ac.in
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('admin@gndec.ac.in', 'password123')}
                className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--page-bg)] hover:bg-[var(--surface-secondary)] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                  <ShieldCheck className="w-4 h-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  <span>GNDEC admin</span>
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1 truncate">
                  admin@gndec.ac.in
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Institutional notice */}
        <div className="text-center p-3.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-color)]">
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            All student and faculty accounts are pre-provisioned with official GNDEC college emails. Use your assigned credentials to sign in.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Eye, EyeOff, Loader2 } from 'lucide-react';

export function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      triggerShake();
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
      triggerShake();
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="min-h-screen bg-[#030303] flex items-center justify-center p-4 relative overflow-hidden">
      <div className={`w-full max-w-md relative z-10 ${shake ? 'animate-shake' : ''}`}>
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="flex flex-col gap-1 w-6 items-start justify-center">
              <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-[#f97316] to-[#f59e0b]" />
              <span className="h-0.5 w-4.5 rounded-full bg-zinc-300" />
              <span className="h-0.5 w-3.5 rounded-full bg-zinc-500" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors uppercase" style={{ letterSpacing: '0.08em' }}>
              Build
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-zinc-100 mb-2 font-sans">Welcome back</h1>
          <p className="text-sm text-zinc-500 font-sans">Sign in to continue building</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 animate-fade-in-up">
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          <div className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="signin-email" className="block text-sm font-medium text-vibe-300 mb-2">
                Email
              </label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="signin-password" className="block text-sm font-medium text-vibe-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="signin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="glass-input w-full px-4 py-3 rounded-xl text-sm pr-11"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-vibe-500 hover:text-vibe-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-gradient w-full py-3 rounded-xl text-sm font-semibold mt-6 flex items-center justify-center gap-2
                       disabled:opacity-50 disabled:cursor-not-allowed"
            id="signin-submit"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          {/* Footer link */}
          <p className="text-center text-sm text-vibe-500 mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-accent-violet hover:text-accent-indigo transition-colors font-medium">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, LogOut, User, ChevronDown } from 'lucide-react';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user
    ? `${user.firstname?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase() || 'U'
    : '';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06]"
         style={{ background: 'rgba(5, 5, 5, 0.8)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex flex-col gap-1 w-6 items-start justify-center">
              <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-[#f97316] to-[#f59e0b]" />
              <span className="h-0.5 w-4.5 rounded-full bg-zinc-300" />
              <span className="h-0.5 w-3.5 rounded-full bg-zinc-500" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors uppercase" style={{ letterSpacing: '0.08em' }}>
              Build
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 group"
                  id="user-menu-button"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f97316] to-[#f59e0b] flex items-center justify-center text-white text-sm font-semibold">
                    {initials}
                  </div>
                  <span className="text-sm font-medium text-vibe-300 hidden sm:block">
                    {user?.firstname || 'User'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-vibe-500 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl glass-card p-1.5 shadow-glass animate-fade-in">
                    <div className="px-3 py-2.5 border-b border-white/[0.06]">
                      <p className="text-sm font-medium text-vibe-100">
                        {user?.firstname} {user?.lastname}
                      </p>
                      <p className="text-xs text-vibe-500 mt-0.5 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setDropdownOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 mt-1 text-sm text-vibe-400 hover:text-red-400 hover:bg-white/[0.03] rounded-lg transition-colors"
                      id="logout-button"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <button className="text-zinc-400 hover:text-white transition-colors" aria-label="Toggle dark mode">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </button>
                <Link
                  to="/signin"
                  className="text-zinc-300 hover:text-white text-sm font-medium transition-colors"
                  id="signin-nav-button"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="border border-white/10 hover:border-white/25 hover:bg-white/[0.02] text-white px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200"
                  id="signup-nav-button"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

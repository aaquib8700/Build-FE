import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProjects, createProject } from '../lib/api';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ExamplePrompts } from '../components/ExamplePrompts';
import { ProjectCard } from '../components/ProjectCard';
import { EmptyState } from '../components/EmptyState';
import type { UserProject } from '../types';

export function LandingPage() {
  const [prompt, setPrompt] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [projects, setProjects] = useState<UserProject[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Fetch recent projects if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setProjectsLoading(true);
      fetchProjects()
        .then((data) => {
          if (data.projects) {
            setProjects(data.projects);
          }
        })
        .catch(console.error)
        .finally(() => setProjectsLoading(false));
    }
  }, [isAuthenticated]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || submitting) return;
    setSubmitting(true);
    if (isAuthenticated) {
      try {
        await createProject(prompt.trim());
      } catch {
        // Non-blocking
      }
    }
    navigate('/builder', { state: { prompt: prompt.trim() } });
  };

  const handleExampleSelect = (text: string) => {
    setPrompt(text);
    textareaRef.current?.focus();
  };

  const focusPrompt = () => {
    textareaRef.current?.focus();
    textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030303] relative overflow-hidden">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Hero Split Section ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 pt-6">

            {/* Left: copy + prompt */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.12] text-white">
                Make stunning websites in seconds with <b className="text-accent-violet">Build</b>
              </h1>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed max-w-xl">
                Describe your vision and watch Build generate, style, and preview your website in real-time. No coding required.
              </p>

              {/* Prompt Input Box — light theme */}
              <form onSubmit={handleSubmit} className="mb-5">
                <div className="light-prompt-card p-5 relative">
                  <textarea
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the website you want to build..."
                    className="light-prompt-input w-full h-24 sm:h-28 p-2"
                    id="prompt-input"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />
                  <div className="flex items-center justify-between mt-3 px-1">
                    <span className="text-xs text-zinc-500 font-medium">
                      {prompt.length > 0 && `${prompt.length} characters`}
                    </span>
                    <button
                      type="submit"
                      disabled={!prompt.trim() || submitting}
                      className="bg-zinc-950 text-white hover:bg-zinc-900 px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all duration-200 disabled:opacity-40"
                      id="generate-button"
                    >
                      {submitting
                        ? <Loader2 className="w-4 h-4 animate-spin" />
                        : <Sparkles className="w-4 h-4 text-[#f97316]" />}
                      {submitting ? 'Generating...' : 'Get started free'}
                      {!submitting && <ArrowRight className="w-4 h-4 text-zinc-400" />}
                    </button>
                  </div>
                </div>
              </form>

              <div className="text-xs text-zinc-500 flex items-center gap-1.5">
                <span>Press</span>
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono text-[10px]">Enter</kbd>
                <span>to generate</span>
              </div>
            </div>

            {/* Right: Isometric blocks SVG */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[400px] aspect-square flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" strokeWidth="1.2">
                  <g transform="translate(180, 20)">
                    <path d="M 80 0 L 150 35 L 80 70 L 10 35 Z" stroke="rgba(255,255,255,0.15)" fill="rgba(255,255,255,0.01)" />
                    <path d="M 10 35 L 80 70 L 80 180 L 10 145 Z" stroke="rgba(255,255,255,0.08)" />
                    <path d="M 80 70 L 150 35 L 150 145 L 80 180 Z" stroke="rgba(255,255,255,0.08)" />
                    <path d="M 20 40 L 90 75 M 30 45 L 100 80 M 40 50 L 110 85 M 50 55 L 120 90 M 60 60 L 130 95 M 70 65 L 140 100" stroke="rgba(255,255,255,0.05)" />
                  </g>
                  <g transform="translate(110, 90)">
                    <path d="M 80 0 L 150 35 L 80 70 L 10 35 Z" stroke="rgba(255,255,255,0.22)" fill="rgba(255,255,255,0.01)" />
                    <path d="M 10 35 L 80 70 L 80 180 L 10 145 Z" stroke="rgba(255,255,255,0.12)" />
                    <path d="M 80 70 L 150 35 L 150 145 L 80 180 Z" stroke="rgba(255,255,255,0.12)" />
                    <path d="M 20 40 L 90 75 M 30 45 L 100 80 M 40 50 L 110 85 M 50 55 L 120 90 M 60 60 L 130 95 M 70 65 L 140 100" stroke="rgba(255,255,255,0.08)" />
                  </g>
                  <g transform="translate(40, 160)">
                    <path d="M 80 0 L 150 35 L 80 70 L 10 35 Z" stroke="rgba(255,255,255,0.3)" fill="rgba(255,255,255,0.01)" />
                    <path d="M 10 35 L 80 70 L 80 180 L 10 145 Z" stroke="rgba(255,255,255,0.16)" />
                    <path d="M 80 70 L 150 35 L 150 145 L 80 180 Z" stroke="rgba(255,255,255,0.16)" />
                    <path d="M 20 40 L 90 75 M 30 45 L 100 80 M 40 50 L 110 85 M 50 55 L 120 90 M 60 60 L 130 95 M 70 65 L 140 100" stroke="rgba(255,255,255,0.1)" />
                  </g>
                </svg>
              </div>
            </div>

          </div>{/* end grid */}

          {/* ── Dashboard Preview Mockup (guests only) ── */}
          {!isAuthenticated && (
            <section className="mb-20">
              <div className="border border-white/[0.06] rounded-xl overflow-hidden bg-[#0c0c0e] w-full aspect-[1.8/1] flex flex-col relative">
                {/* Mockup chrome bar */}
                <div className="h-10 border-b border-white/[0.04] px-4 flex items-center justify-between bg-[#060608]/60 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  </div>
                  <span className="text-[10px] text-zinc-600 font-mono tracking-wider">PROJECT-PREVIEW.ENV</span>
                  <div className="w-12" />
                </div>

                {/* Mockup grid */}
                <div className="flex-1 grid grid-cols-12 min-h-0">
                  {/* Sidebar */}
                  <div className="col-span-3 border-r border-white/[0.04] p-4 flex flex-col gap-4 bg-[#08080a]/60">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded bg-zinc-800" />
                      <div className="h-2 w-20 bg-zinc-800 rounded" />
                    </div>
                    <div className="h-px bg-white/[0.04]" />
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map(x => (
                        <div key={x} className="flex items-center gap-2.5 opacity-60">
                          <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-800" />
                          <div className="h-1.5 w-16 bg-zinc-800 rounded" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main panel */}
                  <div className="col-span-6 p-4 flex flex-col gap-2 relative bg-[#09090b] overflow-hidden">
                    {[
                      { id: 'BLD-142', color: 'bg-amber-500', w: 'w-48' },
                      { id: 'BLD-139', color: 'bg-rose-500', w: 'w-56' },
                      { id: 'BLD-138', color: 'bg-blue-500', w: 'w-40' },
                      { id: 'BLD-135', color: 'bg-emerald-500', w: 'w-44' },
                      { id: 'BLD-131', color: 'bg-zinc-600', w: 'w-36' },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 border border-white/[0.03] bg-[#0c0c0e]/80 rounded-lg hover:border-white/[0.08] transition-all group">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${row.color}`} />
                        <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-600 group-hover:text-zinc-400 transition-colors shrink-0">{row.id}</span>
                        <div className={`h-1.5 ${row.w} bg-zinc-800 rounded group-hover:bg-zinc-700 transition-all`} />
                      </div>
                    ))}

                    {/* Floating pill toolbar */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#121214] border border-zinc-800 rounded-full py-1.5 px-4 flex items-center gap-4">
                      {[
                        "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7",
                        "M4 7V4h16v3M9 20h6M12 4v16",
                        "M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z",
                        "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
                      ].map((d, i) => (
                        <button key={i} className="text-zinc-500 hover:text-white p-1 transition-colors">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d={d} />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right details */}
                  <div className="col-span-3 border-l border-white/[0.04] p-4 flex flex-col gap-5 bg-[#08080a]/60">
                    {[
                      { label: 'Status', color: 'bg-amber-500' },
                      { label: 'Priority', color: 'bg-rose-500' },
                      { label: 'Assignee', color: 'bg-zinc-600' },
                    ].map(({ label, color }) => (
                      <div key={label} className="flex flex-col gap-1.5">
                        <span className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider">{label}</span>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${color}`} />
                          <div className="h-1.5 w-16 bg-zinc-800 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── Example Prompts ── */}
          <section className="mb-12">
            <ExamplePrompts onSelect={handleExampleSelect} />
          </section>

          {/* ── Recent Projects (signed-in only, max 3) ── */}
          {isAuthenticated && (
            <section className="mt-4 mb-12">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-zinc-200">Your recent projects</h2>
                {projects.length > 0 && (
                  <span className="text-xs text-zinc-500 bg-white/[0.04] px-2 py-0.5 rounded-full">
                    {projects.length} total
                  </span>
                )}
              </div>

              {projectsLoading ? (
                <div className="flex justify-center py-8">
                  <div className="premium-loader" />
                </div>
              ) : projects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.slice(0, 3).map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <EmptyState onPromptFocus={focusPrompt} />
              )}
            </section>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, ArrowRight, Calendar } from 'lucide-react';
import type { UserProject } from '../types';

interface ProjectCardProps {
  project: UserProject;
}

function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

  const handleOpen = () => {
    navigate('/builder', { state: { prompt: project.prompt } });
  };

  return (
    <div className="glass-card hover-lift p-5 group relative overflow-hidden"
         id={`project-card-${project.id}`}>
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-gradient opacity-40 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Icon */}
      <div className="w-9 h-9 rounded-lg bg-accent-violet/10 flex items-center justify-center mb-3.5">
        <Terminal className="w-4.5 h-4.5 text-accent-violet" />
      </div>

      {/* Prompt preview */}
      <p className="text-sm text-vibe-300 leading-relaxed line-clamp-3 mb-4 min-h-[3.75rem]">
        {project.prompt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-vibe-500">
          <Calendar className="w-3.5 h-3.5" />
          <span className="text-xs">{formatRelativeDate(project.createdAt)}</span>
        </div>

        <button
          onClick={handleOpen}
          className="flex items-center gap-1.5 text-xs font-medium text-accent-violet hover:text-accent-indigo
                     transition-colors duration-200 group/btn"
          id={`open-project-${project.id}`}
        >
          Open
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
}

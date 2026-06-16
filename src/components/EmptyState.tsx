import React from 'react';
import { Sparkles, ArrowUp } from 'lucide-react';

interface EmptyStateProps {
  onPromptFocus?: () => void;
}

export function EmptyState({ onPromptFocus }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      {/* Sparkle animation */}
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-accent-violet/10 flex items-center justify-center animate-float">
            <Sparkles className="w-8 h-8 text-accent-violet" />
          </div>
        </div>
        {/* Floating particles */}
        <div className="sparkle-particle" style={{ top: '10%', left: '15%', animationDelay: '0s' }} />
        <div className="sparkle-particle" style={{ top: '20%', right: '10%', animationDelay: '1s' }} />
        <div className="sparkle-particle" style={{ bottom: '25%', left: '20%', animationDelay: '2s' }} />
        <div className="sparkle-particle" style={{ bottom: '15%', right: '25%', animationDelay: '0.5s' }} />
      </div>

      <h3 className="text-lg font-semibold text-vibe-200 mb-2">
        No projects yet
      </h3>
      <p className="text-sm text-vibe-500 text-center max-w-sm mb-6 leading-relaxed">
        Describe your first idea above and watch the magic happen. VibeCode will generate a complete application for you.
      </p>

      {onPromptFocus && (
        <button
          onClick={onPromptFocus}
          className="btn-gradient px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
          id="empty-state-cta"
        >
          <ArrowUp className="w-4 h-4" />
          Start Building
        </button>
      )}
    </div>
  );
}

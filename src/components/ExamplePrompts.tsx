import React from 'react';

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void;
}

const EXAMPLES = [
  { emoji: '🎬', text: 'Build a Netflix clone' },
  { emoji: '📊', text: 'Build an admin dashboard' },
  { emoji: '📋', text: 'Build a Kanban board' },
  { emoji: '🎵', text: 'Build a Spotify clone' },
  { emoji: '🏠', text: 'Build an Airbnb clone' },
  { emoji: '🛒', text: 'Build an e-commerce store' },
  { emoji: '💬', text: 'Build a chat application' },
  { emoji: '📝', text: 'Build a blog platform' },
];

export function ExamplePrompts({ onSelect }: ExamplePromptsProps) {
  return (
    <div className="w-full">
      <p className="text-sm text-vibe-500 text-center mb-4 font-medium">
        Need inspiration? Try one of these
      </p>
      <div className="flex flex-wrap justify-center gap-2.5">
        {EXAMPLES.map((example) => (
          <button
            key={example.text}
            onClick={() => onSelect(example.text)}
            className="group flex items-center gap-2 px-4 py-2.5 rounded-full glass-card-sm
                       text-sm text-vibe-400 hover:text-vibe-100
                       hover:border-accent-violet/30 hover:shadow-glow-sm
                       transition-all duration-300 active:scale-95"
            id={`example-prompt-${example.text.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <span className="text-base group-hover:scale-110 transition-transform duration-200">
              {example.emoji}
            </span>
            <span>{example.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

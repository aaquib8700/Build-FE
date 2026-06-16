import React from 'react';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-8 mt-auto bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-zinc-500 text-sm">
            <div className="flex flex-col gap-0.5 w-4 items-start justify-center opacity-60">
              <span className="h-[1.5px] w-4 rounded-full bg-gradient-to-r from-[#f97316] to-[#f59e0b]" />
              <span className="h-[1.5px] w-3 rounded-full bg-zinc-300" />
              <span className="h-[1.5px] w-2.5 rounded-full bg-zinc-500" />
            </div>
            <span>Built with <span className="font-semibold text-zinc-300">Build</span></span>
          </div>
          <p className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Build. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

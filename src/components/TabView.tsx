import React from 'react';
import { Code2, Eye } from 'lucide-react';

interface TabViewProps {
  activeTab: 'code' | 'preview';
  onTabChange: (tab: 'code' | 'preview') => void;
}

export function TabView({ activeTab, onTabChange }: TabViewProps) {
  return (
    <div className="flex space-x-1 mb-4 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04] w-fit">
      <button
        onClick={() => onTabChange('code')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          activeTab === 'code'
            ? 'bg-accent-violet/15 text-accent-violet border border-accent-violet/20'
            : 'text-vibe-400 hover:text-vibe-200 hover:bg-white/[0.03] border border-transparent'
        }`}
        id="tab-code"
      >
        <Code2 className="w-4 h-4" />
        Code
      </button>
      <button
        onClick={() => onTabChange('preview')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          activeTab === 'preview'
            ? 'bg-accent-violet/15 text-accent-violet border border-accent-violet/20'
            : 'text-vibe-400 hover:text-vibe-200 hover:bg-white/[0.03] border border-transparent'
        }`}
        id="tab-preview"
      >
        <Eye className="w-4 h-4" />
        Preview
      </button>
    </div>
  );
}
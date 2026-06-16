import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { Step } from '../types';

interface StepsListProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (stepId: number) => void;
}

export function StepsList({ steps, currentStep, onStepClick }: StepsListProps) {
  return (
    <div className="glass-card p-4 h-full overflow-auto">
      <h2 className="text-sm font-semibold mb-4 text-vibe-300 uppercase tracking-wider">
        Build Steps
      </h2>
      <div className="space-y-2">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`p-2.5 rounded-xl cursor-pointer transition-all duration-200 ${currentStep === step.id
              ? 'bg-accent-violet/10 border border-accent-violet/20'
              : 'hover:bg-white/[0.03] border border-transparent'
              }`}
            onClick={() => onStepClick(step.id)}
          >
            <div className="flex items-center gap-2.5">
              {step.status === 'completed' ? (
                <CheckCircle className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0" />
              ) : step.status === 'in-progress' ? (
                <Clock className="w-4.5 h-4.5 text-accent-violet animate-pulse flex-shrink-0" />
              ) : (
                <Circle className="w-4.5 h-4.5 text-vibe-600 flex-shrink-0" />
              )}
              <h3 className="text-sm font-medium text-vibe-200 truncate">{step.title}</h3>
            </div>
            {step.description && (
              <p className="text-xs text-vibe-500 mt-1.5 ml-7">{step.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
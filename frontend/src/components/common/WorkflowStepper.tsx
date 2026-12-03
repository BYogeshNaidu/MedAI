import React from 'react';
import { Check } from 'lucide-react';

interface WorkflowStepperProps {
  steps: string[];
  currentStep: number;
}

export const WorkflowStepper: React.FC<WorkflowStepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center space-x-2 py-1 select-none">
      {steps.map((label, idx) => {
        const stepNum = idx + 1;
        const isDone = stepNum < currentStep;
        const isCurrent = stepNum === currentStep;

        return (
          <React.Fragment key={label}>
            <div
              className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                isDone
                  ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                  : isCurrent
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800/40 text-slate-500 border border-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                  isDone
                    ? 'bg-emerald-400 text-slate-950 font-bold'
                    : isCurrent
                    ? 'bg-white text-blue-600 font-bold'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {isDone ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : stepNum}
              </div>
              <span>{label}</span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`h-0.5 w-6 rounded ${
                  isDone ? 'bg-emerald-600/60' : 'bg-slate-800'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

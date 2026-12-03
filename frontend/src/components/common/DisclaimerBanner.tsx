import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface DisclaimerBannerProps {
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="flex items-center space-x-2 p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/50 text-amber-300 text-[11px] leading-tight">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
        <span>This is an AI-assisted analysis and should not be used as a substitute for professional medical evaluation.</span>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-lg bg-amber-950/20 border border-amber-800/40 text-amber-200/90 text-xs flex items-start space-x-3">
      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <div className="font-semibold text-amber-300 uppercase tracking-wider text-[10px]">
          Academic & Research Demonstration Only
        </div>
        <p className="leading-relaxed text-slate-300 text-[11px]">
          MedAI is an academic research software platform. AI outputs are model-generated and may contain false positives or negatives. Results are not a substitute for evaluation by a qualified medical professional and must not be used as an autonomous clinical diagnosis or treatment decision.
        </p>
      </div>
    </div>
  );
};

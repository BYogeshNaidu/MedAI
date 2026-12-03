import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanLine,
  Bone,
  Brain,
  Users,
  FolderOpen,
  FileCheck2,
  Cpu,
  ShieldAlert,
  Settings as SettingsIcon,
  CheckCircle2,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
      isActive
        ? 'bg-blue-600/20 text-cyan-400 border-l-2 border-cyan-400 font-semibold'
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
    }`;

  return (
    <aside className="w-52 shrink-0 bg-[#0D1726] border-r border-[#1E293B] flex flex-col justify-between select-none">
      <div className="p-3 space-y-6">
        {/* Navigation Groups */}
        <div>
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard className="w-4 h-4 text-slate-400" />
            <span>Dashboard</span>
          </NavLink>
        </div>

        {/* ANALYSIS (Locked 3 Modules) */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            AI Imaging Modules
          </div>

          <NavLink to="/chest-xray" className={linkClass}>
            <ScanLine className="w-4 h-4 text-cyan-400" />
            <span>Chest X-Ray</span>
          </NavLink>

          <NavLink to="/fracture" className={linkClass}>
            <Bone className="w-4 h-4 text-blue-400" />
            <span>X-Ray Fracture</span>
          </NavLink>

          <NavLink to="/brain-mri" className={linkClass}>
            <Brain className="w-4 h-4 text-indigo-400" />
            <span>Brain MRI</span>
          </NavLink>
        </div>

        {/* DATA */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Clinical Data
          </div>

          <NavLink to="/patients" className={linkClass}>
            <Users className="w-4 h-4" />
            <span>Patient Records</span>
          </NavLink>

          <NavLink to="/studies" className={linkClass}>
            <FolderOpen className="w-4 h-4" />
            <span>Studies</span>
          </NavLink>

          <NavLink to="/reports" className={linkClass}>
            <FileCheck2 className="w-4 h-4" />
            <span>Reports</span>
          </NavLink>
        </div>

        {/* SYSTEM */}
        <div className="space-y-1">
          <div className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            System & Security
          </div>

          <NavLink to="/models" className={linkClass}>
            <Cpu className="w-4 h-4" />
            <span>Model Status</span>
          </NavLink>

          <NavLink to="/audit" className={linkClass}>
            <ShieldAlert className="w-4 h-4" />
            <span>Audit Log</span>
          </NavLink>

          <NavLink to="/settings" className={linkClass}>
            <SettingsIcon className="w-4 h-4" />
            <span>Settings</span>
          </NavLink>
        </div>
      </div>

      {/* Footer System Status */}
      <div className="p-3 border-t border-[#1E293B] bg-[#0A111E]">
        <div className="flex items-center space-x-2 px-2 py-1.5 rounded bg-slate-900/80 border border-slate-800">
          <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
          <div className="text-[11px] font-medium text-slate-300">
            Local workstation
          </div>
          <span className="text-[9px] text-slate-400 ml-auto font-mono">v1.0.0</span>
        </div>
        <div className="mt-2 text-[9px] text-center text-slate-400 font-medium">
          Research & Academic Workstation
        </div>
      </div>
    </aside>
  );
};

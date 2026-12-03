import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  FolderOpen,
  ScanLine,
  Bone,
  Brain,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  ArrowRight,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { dataService } from '../services/api';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [models, setModels] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dash, modelData] = await Promise.all([
        dataService.getDashboard(),
        dataService.getModels()
      ]);
      setStats(dash);
      setModels(modelData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-8 space-y-8 bg-[#070B14] overflow-y-auto">
      {/* Welcome Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Imaging Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">
            Local-first AI imaging workstation for fracture detection, pneumonia assessment, and MRI reconstruction.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>{stats ? 'Workstation connected' : loading ? 'Connecting…' : 'Connection unavailable'}</span>
          </div>
        </div>
      </div>

      <DisclaimerBanner compact />

      {!!stats?.demo_studies && <p className="text-xs text-slate-400">{stats.demo_studies} demonstration/test studies are kept separately. Enable “Include test / legacy demo” in Studies to review them.</p>}
      {/* Primary Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Registered Patients</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-white font-mono">{stats?.patients ?? 0}</div>
          <div className="text-[11px] text-slate-400">Active cohort records</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Studies</span>
            <FolderOpen className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-white font-mono">{stats?.total_studies ?? 0}</div>
          <div className="text-[11px] text-slate-400">Uploaded clinical studies · test data excluded</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">AI Inferences</span>
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white font-mono">{stats?.ai_completed ?? 0}</div>
          <div className="text-[11px] text-emerald-400 font-medium">Verified inference jobs</div>
        </div>

        <div className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Studies Today</span>
            <Clock className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-white font-mono">{stats?.today_studies ?? 0}</div>
          <div className="text-[11px] text-slate-400">Session examination count</div>
        </div>
      </div>

      {/* 3 Locked Imaging Modules Quick Launch Cards */}
      <div className="space-y-3">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Imaging Modality Workstations</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Module 1: Chest X-Ray */}
          <div
            onClick={() => navigate('/chest-xray')}
            className="group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-cyan-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-cyan-500/5"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <ScanLine className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-cyan-400 font-semibold">{stats?.counts?.chest_xray || 0} Studies</span>
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">Chest X-Ray (Pneumonia)</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Single radiograph analysis, TorchXRayVision pathology scores, and true Grad-CAM activation heatmaps.
              </p>
            </div>
            <div className="flex items-center text-xs text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
              <span>Open Workstation</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Module 2: Fracture Scanner */}
          <div
            onClick={() => navigate('/fracture')}
            className="group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-blue-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-blue-500/5"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-blue-950/80 border border-blue-800 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <Bone className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-blue-400 font-semibold">{stats?.counts?.fracture || 0} Studies</span>
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">X-Ray (Fracture Scanner)</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Single-image inspection and optional model localization with traceable detector outputs.
              </p>
            </div>
            <div className="flex items-center text-xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
              <span>Open Workstation</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Module 3: Brain MRI 3D */}
          <div
            onClick={() => navigate('/brain-mri')}
            className="group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-indigo-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-indigo-500/5"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-indigo-950/80 border border-indigo-800 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Brain className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-indigo-400 font-semibold">{stats?.counts?.mri || 0} Studies</span>
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-indigo-400 transition-colors">Brain MRI</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Validated DICOM and NIfTI geometry, synchronized orthogonal views and interactive 3D reconstruction.
              </p>
            </div>
            <div className="flex items-center text-xs text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform">
              <span>Open Workstation</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: System Health & Recent Studies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* System Health / Model Readiness (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white tracking-wide">System & Model Status</h3>
            <span className="text-[10px] text-slate-400 uppercase font-mono">Real Backend Checks</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-200 font-medium">Backend API Service</span>
              </div>
              <span className="text-emerald-400 font-semibold">{stats ? 'Connected' : 'Unavailable'}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-200 font-medium">SQLite Database</span>
              </div>
              <span className="text-emerald-400 font-semibold">{stats ? 'Connected' : 'Unavailable'}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-200 font-medium">Chest X-Ray (TorchXRayVision)</span>
              </div>
              <span className="text-cyan-400 font-semibold">{models?.models?.find((m: any) => m.kind === 'chest_xray')?.status || 'Checking…'}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-200 font-medium">Brain MRI (MONAI SegResNet)</span>
              </div>
              <span className="text-indigo-400 font-semibold">{models?.models?.find((m: any) => m.kind === 'mri')?.status || 'Checking…'}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-200 font-medium">Fracture Localization Model</span>
              </div>
              <span className="text-blue-400 font-semibold">{models?.models?.find((m: any) => m.kind === 'fracture')?.status || 'Checking…'}</span>
            </div>
          </div>
        </div>

        {/* Recent Studies (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white tracking-wide">Recent Examinations</h3>
            <button onClick={() => navigate('/studies')} className="text-xs text-cyan-400 hover:underline">
              View all
            </button>
          </div>

          <div className="space-y-2">
            {stats?.recent_studies && stats.recent_studies.length > 0 ? (
              stats.recent_studies.slice(0, 5).map((exam: any) => (
                <div
                  key={exam.id}
                  onClick={() => {
                    if (exam.kind === 'chest_xray') navigate(`/chest-xray?studyId=${exam.id}`);
                    else if (exam.kind === 'fracture') navigate(`/fracture?studyId=${exam.id}`);
                    else navigate(`/brain-mri?studyId=${exam.id}`);
                  }}
                  className="p-3 rounded-lg bg-slate-900/50 hover:bg-slate-800/60 border border-slate-800 cursor-pointer flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center font-bold text-xs text-cyan-400">
                      {exam.kind === 'chest_xray' ? 'CXR' : exam.kind === 'fracture' ? 'FX' : 'MRI'}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {exam.patient_name || 'Patient'} ({exam.patient_code || 'P-0000'})
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {exam.kind.replace('_', ' ').toUpperCase()} • {new Date(exam.created_at).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800">
                    {exam.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-xs text-slate-500">
                No studies recorded yet. Upload an image to start.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

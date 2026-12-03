import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, RefreshCw, Layers, ShieldCheck, HardDrive } from 'lucide-react';
import { dataService } from '../services/api';
import { ModelStatusResponse } from '../types';

export const ModelsPage: React.FC = () => {
  const [data, setData] = useState<ModelStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState<string | null>(null);

  useEffect(() => {
    loadModels();
  }, []);

  const loadModels = async () => {
    setLoading(true);
    try {
      const res = await dataService.getModels();
      setData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (kind: string) => {
    setVerifying(kind);
    try {
      await dataService.verifyModel(kind);
      await loadModels();
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Verification error');
    } finally {
      setVerifying(null);
    }
  };

  return (
    <div className="flex-1 p-8 space-y-8 bg-[#070B14] overflow-y-auto">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">AI Model Registry & Provenance</h1>
        <p className="text-xs text-slate-400 mt-1">
          Inspection, cryptographic verification, and runtime hardware status for locked imaging pipelines.
        </p>
      </div>

      <div className="neutral-note">Reconstruction and image viewing use the installed imaging libraries. AI analysis additionally requires its optional runtime and a compatible trained checkpoint with a verified manifest. Installing a library alone does not install trained weights.</div>
      {/* Models Status Cards */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Configured Neural Architectures</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data?.models.map((m) => (
            <div
              key={m.kind}
              className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      m.status === 'READY'
                        ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400'
                        : 'bg-amber-950/80 border-amber-800 text-amber-400'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">{m.name}</h3>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5 capitalize">Modality: {m.kind.replace('_', ' ')}</div>
                </div>

                <div className="p-3 rounded-lg bg-[#0D1726] border border-slate-800 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Runtime Device:</span>
                    <span className="font-semibold text-white font-mono">{m.device || 'Not loaded'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Weights Hash:</span>
                    <span className="font-mono text-cyan-400 text-[10px]">{m.loaded ? 'SHA-256 verified' : 'Not verified'}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 leading-tight pt-1 border-t border-slate-800">
                    {m.reason || 'Installed and available for study inference.'}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleVerify(m.kind)}
                disabled={verifying === m.kind}
                className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-2 border border-slate-700 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${verifying === m.kind ? 'animate-spin' : ''}`} />
                <span>{verifying === m.kind ? 'Verifying...' : 'Verify & Reload Checkpoint'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Package Environment Diagnostics */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Local Medical AI Libraries</h2>
        <div className="rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3">Package Name</th>
                <th className="px-5 py-3">Installed Version</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Diagnostics Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {data?.packages.map((pkg) => (
                <tr key={pkg.name} className="hover:bg-slate-900/50">
                  <td className="px-5 py-3 font-semibold text-white font-mono">{pkg.name}</td>
                  <td className="px-5 py-3 font-mono text-cyan-400">{pkg.version || 'Not Detected'}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        pkg.status === 'READY'
                          ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400'
                          : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {pkg.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-400">{pkg.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

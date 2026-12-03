import React, { useState, useEffect } from 'react';
import { FileCheck2, Download, Eye, Calendar, FileText } from 'lucide-react';
import { dataService } from '../services/api';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    try {
      const data = await dataService.getReports();
      setReports(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (id: string) => {
    window.open(`/api/reports/${id}/pdf?download=true`, '_blank');
  };

  const handlePreview = (id: string) => {
    window.open(`/api/reports/${id}/preview`, '_blank');
  };

  return (
    <div className="flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">Research PDF Reports</h1>
        <p className="text-xs text-slate-400 mt-1">Stored study reports with source images, model availability and SHA-256 checksums.</p>
      </div>

      <div className="rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="px-5 py-3">Report ID</th>
              <th className="px-5 py-3">Patient</th>
              <th className="px-5 py-3">Modality</th>
              <th className="px-5 py-3">SHA-256 Hash</th>
              <th className="px-5 py-3">Generated</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]">
            {reports.length > 0 ? (
              reports.map((r) => (
                <tr key={r.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-cyan-400 font-semibold">{r.id.slice(0, 10).toUpperCase()}</td>
                  <td className="px-5 py-3.5 text-white font-medium">
                    {r.examination?.patient_name || 'Patient'} ({r.examination?.patient_code || 'P-0000'})
                  </td>
                  <td className="px-5 py-3.5 text-slate-300 capitalize">
                    {r.examination?.kind ? r.examination.kind.replace('_', ' ') : 'Medical Examination'}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[10px] text-slate-400">
                    {r.sha256?.slice(0, 16)}...
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{new Date(r.created_at).toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <button
                      onClick={() => handlePreview(r.id)}
                      className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-[11px] inline-flex items-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Preview</span>
                    </button>
                    <button
                      onClick={() => handleDownload(r.id)}
                      className="px-2.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[11px] inline-flex items-center space-x-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-10 text-slate-500">
                  No reports generated yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

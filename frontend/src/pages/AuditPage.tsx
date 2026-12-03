import React, { useState, useEffect } from 'react';
import { ShieldAlert, User, Calendar, Activity, Lock } from 'lucide-react';
import { dataService } from '../services/api';
import { AuditLogItem } from '../types';

export const AuditPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAudit();
  }, []);

  const loadAudit = async () => {
    setLoading(true);
    try {
      const data = await dataService.getAuditLogs();
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">HIPAA Security Audit Trail</h1>
        <p className="text-xs text-slate-400 mt-1">Immutable access, ingestion, and report generation logging.</p>
      </div>

      <div className="rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="px-5 py-3">Timestamp</th>
              <th className="px-5 py-3">User ID</th>
              <th className="px-5 py-3">Action Event</th>
              <th className="px-5 py-3">Target / Resource</th>
              <th className="px-5 py-3">Audit Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]">
            {logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-900/50">
                  <td className="px-5 py-3 text-slate-300 font-mono text-[11px]">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                  <td className="px-5 py-3 font-mono text-cyan-400 font-semibold">
                    {log.user_id ? `User #${log.user_id}` : 'System'}
                  </td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-200 uppercase font-mono">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-slate-300 text-[11px]">{log.target || '—'}</td>
                  <td className="px-5 py-3 text-slate-400 max-w-xs truncate">{log.detail || '—'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-10 text-slate-500">
                  No security audit events recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

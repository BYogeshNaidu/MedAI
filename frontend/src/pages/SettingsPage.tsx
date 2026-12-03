import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, Building, ShieldCheck, Check } from 'lucide-react';
import { dataService } from '../services/api';

export const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState({
    institution_name: '',
    report_footer: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    dataService.getSettings().then(setSettings);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dataService.updateSettings(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert('Failed to save settings');
    }
  };

  return (
    <div className="flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">Workstation Configuration</h1>
        <p className="text-xs text-slate-400 mt-1">Configure clinical institution metadata and PDF reporting parameters.</p>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-5 text-xs">
        <div>
          <label className="block text-slate-300 font-semibold mb-1.5 flex items-center space-x-2">
            <Building className="w-4 h-4 text-cyan-400" />
            <span>Healthcare / Research Institution Name</span>
          </label>
          <input
            type="text"
            required
            value={settings.institution_name}
            onChange={(e) => setSettings({ ...settings, institution_name: e.target.value })}
            className="w-full bg-[#0D1726] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
          />
          <span className="text-[11px] text-slate-500 mt-1 block">Displayed on generated diagnostic PDF report headers.</span>
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-1.5 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>PDF Legal & Regulatory Disclaimer</span>
          </label>
          <textarea
            rows={4}
            required
            value={settings.report_footer}
            onChange={(e) => setSettings({ ...settings, report_footer: e.target.value })}
            className="w-full bg-[#0D1726] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
          />
        </div>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          {saved ? (
            <span className="text-xs text-emerald-400 flex items-center space-x-1 font-semibold">
              <Check className="w-4 h-4" />
              <span>Settings saved successfully</span>
            </span>
          ) : <span />}

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center space-x-2 shadow-lg shadow-blue-500/20"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};

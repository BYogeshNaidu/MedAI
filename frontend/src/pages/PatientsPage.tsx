import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, User, Calendar, Phone, Mail, FileText, ChevronRight } from 'lucide-react';
import { dataService } from '../services/api';
import { Patient } from '../types';

export const PatientsPage: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    patient_id: '',
    name: '',
    age: 35,
    sex: 'Female',
    phone: '',
    email: '',
    notes: '',
  });

  useEffect(() => {
    loadPatients();
  }, [search]);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const list = await dataService.getPatients(search);
      setPatients(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dataService.createPatient(formData);
      setShowModal(false);
      setFormData({
        patient_id: '',
        name: '',
        age: 35,
        sex: 'Female',
        phone: '',
        email: '',
        notes: '',
      });
      loadPatients();
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to create patient');
    }
  };

  return (
    <div className="flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Patient Directory</h1>
          <p className="text-xs text-slate-400 mt-1">Manage clinical cohort records and examination histories.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Patient</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search by patient ID or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patients.map((p) => (
          <div
            key={p.id}
            className="p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-slate-700 transition-colors space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-cyan-400">
                  {p.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{p.name}</h3>
                  <span className="font-mono text-[11px] text-cyan-400 font-semibold">{p.patient_id}</span>
                </div>
              </div>

              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                {p.age}y • {p.sex}
              </span>
            </div>

            {p.notes && (
              <p className="text-xs text-slate-400 line-clamp-2 italic bg-[#0A111E] p-2.5 rounded-lg border border-slate-800">
                "{p.notes}"
              </p>
            )}

            <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
              {p.phone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>{p.phone}</span>
                </div>
              )}
              {p.email && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span>{p.email}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Patient Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D1726] border border-[#1E293B] rounded-xl p-6 shadow-2xl space-y-5">
            <h2 className="text-base font-bold text-white">Register New Patient</h2>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Patient ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. P-00125"
                  value={formData.patient_id}
                  onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                  className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Robert Johnson"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Age</label>
                  <input
                    type="number"
                    min="0"
                    max="120"
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Biological Sex</label>
                  <select
                    value={formData.sex}
                    onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                    className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">Clinical Notes</label>
                <textarea
                  rows={3}
                  placeholder="Chief complaint, symptoms, or study notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                >
                  Save Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

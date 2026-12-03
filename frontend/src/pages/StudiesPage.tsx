import React, { useState, useEffect, useRef } from 'react';

import { useNavigate } from 'react-router-dom';

import { FolderOpen, Filter, Search, ArrowRight, ScanLine, Bone, Brain, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

import { dataService } from '../services/api';

import { Examination } from '../types';

export const StudiesPage: React.FC = () => {

  const navigate = useNavigate();

  const [studies, setStudies] = useState<Examination[]>([]);

  const [kindFilter, setKindFilter] = useState('');

  const [statusFilter, setStatusFilter] = useState('');

  const [query, setQuery] = useState(''), [dateFrom, setDateFrom] = useState(''), [dateTo, setDateTo] = useState(''), [order, setOrder] = useState('newest'), [includeDemo, setIncludeDemo] = useState(false), [page, setPage] = useState(0), [error, setError] = useState('');

  const [loading, setLoading] = useState(true);
  const requestNumber = useRef(0);

  useEffect(() => {

    loadStudies();

  }, [kindFilter, statusFilter, query, dateFrom, dateTo, order, includeDemo, page]);

  const loadStudies = async () => {

    const request = ++requestNumber.current;
    setLoading(true);

    try {

      const data = await dataService.getExaminations(kindFilter, statusFilter, { q: query, date_from: dateFrom || undefined, date_to: dateTo || undefined, order, include_demo: includeDemo, offset: page*50 });

      if (request === requestNumber.current) { setStudies(data); setError(''); }

    } catch (err) {

      if (request === requestNumber.current) setError('Study list could not be loaded.');

    } finally {

      if (request === requestNumber.current) setLoading(false);

    }

  };

  const getModalityIcon = (kind: string) => {

    if (kind === 'chest_xray') return <ScanLine className="w-4 h-4 text-cyan-400" />;

    if (kind === 'fracture') return <Bone className="w-4 h-4 text-blue-400" />;

    return <Brain className="w-4 h-4 text-indigo-400" />;

  };

  const openStudy = (study: Examination) => {

    if (study.kind === 'chest_xray') navigate(`/chest-xray?studyId=${study.id}`);

    else if (study.kind === 'fracture') navigate(`/fracture?studyId=${study.id}`);

    else navigate(`/brain-mri?studyId=${study.id}`);

  };

  return (

    <div className="flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-xl font-bold text-white tracking-tight">Study Catalog</h1>

          <p className="text-xs text-slate-400 mt-1">Review radiological examinations, analysis results, and derived assets.</p>

        </div>

        {/* Filter controls */}

        <div className="flex items-center space-x-3">

          <select

            value={kindFilter}

            aria-label="Modality filter" onChange={(e) => { setKindFilter(e.target.value); setPage(0); }}

            className="bg-[#111D33] border border-[#1E293B] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"

          >

            <option value="">All Modalities</option>

            <option value="chest_xray">Chest X-Ray</option>

            <option value="fracture">Fracture X-Ray</option>

            <option value="mri">Brain MRI</option>

          </select>

          <select

            value={statusFilter}

            aria-label="Status filter" onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}

            className="bg-[#111D33] border border-[#1E293B] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"

          >

            <option value="">All Statuses</option>

            <option value="COMPLETED">Completed</option>

            <option value="PROCESSING">Processing</option><option value="AWAITING_SELECTION">Review series</option><option value="CANCELLED">Cancelled</option>

            <option value="FAILED">Failed</option>

          </select>

        </div>

      </div>

      <div className="flex gap-3 items-center flex-wrap text-xs">

        <input aria-label="Search studies" type="search" value={query} placeholder="Search patient or study ID" onChange={e => { setQuery(e.target.value); setPage(0); }} />

        <label>From <input aria-label="From date" type="date" value={dateFrom} onChange={e => { setDateFrom(e.target.value); setPage(0); }} /></label>

        <label>To <input aria-label="To date" type="date" value={dateTo} onChange={e => { setDateTo(e.target.value); setPage(0); }} /></label>

        <select aria-label="Study sort order" value={order} onChange={e => setOrder(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>

        <label className="check-row"><input type="checkbox" checked={includeDemo} onChange={e => { setIncludeDemo(e.target.checked); setPage(0); }} />Include test / legacy demo</label>

      </div>

      {error && <div className="error-box" role="alert">{error}</div>}

      {/* Studies Table */}

      <div className="rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden">

        <table className="w-full text-left text-xs">

          <thead className="bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">

            <tr>

              <th className="px-5 py-3">Modality</th>

              <th className="px-5 py-3">Study ID</th>

              <th className="px-5 py-3">Patient</th>

              <th className="px-5 py-3">Status</th>

              <th className="px-5 py-3">Created</th>

              <th className="px-5 py-3 text-right">Action</th>

            </tr>

          </thead>

          <tbody className="divide-y divide-[#1E293B]">

            {studies.length > 0 ? (

              studies.map((s) => (

                <tr key={s.id} className="hover:bg-slate-900/50 transition-colors">

                  <td className="px-5 py-3.5 flex items-center space-x-2.5 font-semibold text-white">

                    <div className="w-7 h-7 rounded bg-slate-800 flex items-center justify-center">

                      {getModalityIcon(s.kind)}

                    </div>

                    <span>{s.kind === 'chest_xray' ? 'Chest X-Ray' : s.kind === 'fracture' ? 'Fracture Scanner' : 'Brain MRI 3D'}</span>

                  </td>

                  <td className="px-5 py-3.5 font-mono text-cyan-400 font-semibold">{s.id.slice(0, 10)}{(s as any).is_demo && <span className="block text-[9px] text-amber-400 mt-1">TEST / LEGACY DEMO</span>}</td>

                  <td className="px-5 py-3.5 text-slate-300 font-medium">

                    {s.patient_name || 'Patient'} <span className="text-slate-500 text-[11px]">({s.patient_code || 'ID unavailable'})</span>

                  </td>

                  <td className="px-5 py-3.5">

                    <span

                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${

                        s.status === 'COMPLETED'

                          ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400'

                          : s.status === 'PROCESSING'

                          ? 'bg-blue-950/80 border-blue-800 text-blue-400'

                          : 'bg-red-950/80 border-red-800 text-red-400'

                      }`}

                    >

                      {s.status}

                    </span>

                  </td>

                  <td className="px-5 py-3.5 text-slate-400">{new Date(s.created_at).toLocaleString()}</td>

                  <td className="px-5 py-3.5 text-right">

                    <button

                      onClick={() => openStudy(s)}

                      className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-[11px] inline-flex items-center space-x-1"

                    >

                      <span>Open</span>

                      <ArrowRight className="w-3 h-3" />

                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan={6} className="text-center py-10 text-slate-500">

                  {loading ? 'Loading studies…' : 'No matching studies found.'}

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      <div className="flex justify-end gap-3 items-center text-xs"><button className="btn" disabled={page === 0 || loading} onClick={() => setPage(page-1)}>Previous</button><span>Page {page+1}</span><button className="btn" disabled={studies.length < 50 || loading} onClick={() => setPage(page+1)}>Next</button></div>

    </div>

  );

};


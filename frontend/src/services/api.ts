import axios from 'axios';
import { User, Patient, Examination, ReportItem, ModelStatusResponse, AuditLogItem } from '../types';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medai_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !window.location.pathname.startsWith('/login')) {
      localStorage.removeItem('medai_token');
      localStorage.removeItem('medai_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  async login(username: string, password: string) {
    const res = await api.post('/auth/login', { username, password });
    if (res.data.token) {
      localStorage.setItem('medai_token', res.data.token);
      localStorage.setItem('medai_user', JSON.stringify(res.data.user));
    }
    return res.data;
  },
  async me() {
    const res = await api.get('/auth/me');
    return res.data.user as User;
  },
  async logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('medai_token');
      localStorage.removeItem('medai_user');
    }
  },
};

export const dataService = {
  async getDashboard() {
    const res = await api.get('/dashboard');
    return res.data;
  },
  async getPatients(q = '') {
    const res = await api.get('/patients', { params: { q, limit: 200 } });
    return res.data.items as Patient[];
  },
  async getPatient(id: number) {
    const res = await api.get(`/patients/${id}`);
    return res.data;
  },
  async createPatient(data: Partial<Patient>) {
    const res = await api.post('/patients', data);
    return res.data as Patient;
  },
  async getExaminations(kind = '', status = '', filters: Record<string, any> = {}) {
    const res = await api.get('/examinations', { params: { kind, status, ...filters } });
    return res.data.items as Examination[];
  },
  async getExamination(id: string) {
    const res = await api.get(`/examinations/${id}`);
    return res.data as Examination;
  },
  async uploadExamination(formData: FormData) {
    const res = await api.post('/examinations', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data as Examination;
  },
  async runExamination(id: string, runModel = true, targetClass = '') {
    const res = await api.post(`/examinations/${id}/run`, { run_model: runModel, target_class: targetClass });
    return res.data;
  },
  async createReport(id: string) {
    const res = await api.post(`/examinations/${id}/reports`);
    return res.data as ReportItem;
  },
  async getReports() {
    const res = await api.get('/reports');
    return res.data;
  },
  async getModels() {
    const res = await api.get('/models');
    return res.data as ModelStatusResponse;
  },
  async verifyModel(kind: string) {
    const res = await api.post(`/models/${kind}/verify`);
    return res.data;
  },
  async getAuditLogs() {
    const res = await api.get('/audit');
    return res.data.items as AuditLogItem[];
  },
  async getSettings() {
    const res = await api.get('/settings');
    return res.data;
  },
  async updateSettings(data: any) {
    const res = await api.put('/settings', data);
    return res.data;
  },
};

export default api;

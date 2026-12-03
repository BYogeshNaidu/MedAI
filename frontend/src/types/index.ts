export interface User {
  id: number;
  username: string;
  display_name: string;
  role: "ADMIN" | "CLINICIAN";
  active: boolean;
  created_at?: string;
}

export interface Patient {
  id: number;
  patient_id: string;
  name: string;
  age: number;
  sex: string;
  phone?: string;
  email?: string;
  notes?: string;
  archived: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Examination {
  id: string;
  patient_id: number;
  patient_name?: string;
  patient_code?: string;
  kind: "fracture" | "chest_xray" | "mri";
  status: "UPLOADED" | "QUEUED" | "PROCESSING" | "COMPLETED" | "FAILED" | "MODEL_UNAVAILABLE" | "AWAITING_SELECTION" | "CANCELLED";
  stage: string;
  created_by: number;
  files: Array<{
    name: string;
    original_name: string;
    size: number;
    sha256: string;
    extension: string;
    path: string;
  }>;
  options: Record<string, any>;
  error?: string;
  created_at: string;
  completed_at?: string;
  processing_seconds?: number;
  result?: AnalysisResult;
  reports?: ReportItem[];
}

export interface AnalysisResult {
  examination_id: string;
  inference_executed: boolean;
  model: Record<string, any>;
  predictions: Array<Record<string, any>>;
  measurements: Record<string, any>;
  metadata_json: Record<string, any>;
  assets: Record<string, string>;
  warnings: string[];
  model_error?: string;
}

export interface ReportItem {
  id: string;
  examination_id: string;
  sha256: string;
  generated_by: number;
  created_at: string;
}

export interface AuditLogItem {
  id: number;
  user_id?: number;
  action: string;
  target: string;
  detail: string;
  created_at: string;
}

export interface ModelStatusResponse {
  packages: Array<{
    name: string;
    version: string | null;
    status: string;
    note: string;
  }>;
  models: Array<{
    kind: string;
    name: string;
    status: string;
    loaded: boolean;
    version?: string;
    source?: string;
    license?: string;
    path?: string;
    reason?: string;
    device?: string;
  }>;
}

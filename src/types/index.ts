// User types
export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'data_entry' | 'viewer';
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token?: string;
  token_type: string;
}

// School types
export interface School {
  id: number;
  school_name: string;
  school_no: string;
  umaffno?: string;
  state?: string;
  district?: string;
  created_at: string;
}

// Training Session types
export interface TrainingSession {
  id: number;
  school_id: number;
  session: string;
  tpid: string;
  tsid: string;
  training_title: string;
  participants_count: number;
  uploaded_by?: number;
  created_at: string;
  updated_at: string;
}

export interface SchoolDetail extends School {
  trainings: TrainingSession[];
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  status: number;
}

// Filter types
export interface TrainingFilters {
  session?: string;
  school_name?: string;
  training_title?: string;
  page?: number;
  limit?: number;
}

// Analytics types
export interface DashboardStats {
  total_schools: number;
  total_trainings: number;
  total_participants: number;
  sessions: string[];
}

export interface ParticipantsBySession {
  [key: string]: number;
}

export interface TrainingDistribution {
  [key: string]: number;
}

export interface TopSchool {
  school_name: string;
  school_no: string;
  training_count: number;
  participant_count: number;
}

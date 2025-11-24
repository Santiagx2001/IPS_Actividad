// Common types used throughout the application

// User types
export interface User {
  id: number;
  email: string;
  name?: string;
  role?: string;
  [key: string]: any; // Permitir propiedades adicionales
}

// Auth service result types
export interface LoginResult {
  token: string | null;
  user: User | null;
  role: string | null;
  success: boolean;
  message: string;
}

export interface RegisterResult {
  success: boolean;
  data?: any;
  error?: any;
  message: string;
}

export interface VerifyTokenResult {
  valid: boolean;
  role: string | null;
  user: User | null;
  token?: string;
}

export interface AuthResponse {
  token: string;
  user?: User;
}

// API service types
export interface ApiResponse<T = any> {
  data?: T;
  error?: any;
  success: boolean;
  message?: string;
}

// Appointment types
export interface Appointment {
  id: number;
  date: string;
  time: string;
  status: string;
  patientId: number;
  specialistId: number;
  specialty: string;
  notes?: string;
}

// Specialist types
export interface Specialist {
  id: number;
  name: string;
  email: string;
  specialty: string;
  availableDates: string[];
}

// Patient types
export interface Patient {
  id: number;
  name: string;
  email: string;
  dateOfBirth: string;
  medicalHistory?: string;
}

// Clinical history types
export interface ClinicalHistory {
  id: number;
  patientId: number;
  diagnosis: string;
  treatment: string;
  date: string;
  notes?: string;
}
// src/types/services.ts

// Interfaces para Appointment
export interface Appointment {
  id: number;
  date: string;
  time: string;
  status: string;
  patientId: number;
  specialistId: number;
  specialty: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateAppointmentRequest {
  date: string;
  time: string;
  patientId: number;
  specialistId: number;
  specialty: string;
  notes?: string;
}

export interface UpdateAppointmentRequest {
  id: number;
  date?: string;
  time?: string;
  status?: string;
  notes?: string;
}

// Interfaces para Medical History
export interface MedicalHistory {
  id: number;
  patientId: number;
  diagnosis: string;
  treatment: string;
  date: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMedicalHistoryRequest {
  patientId: number;
  diagnosis: string;
  treatment: string;
  date: string;
  notes?: string;
}

// Interfaces para Clinical History Follow-up
export interface MedicalConsultation {
  id: number;
  historyId: number;
  date: string;
  symptoms: string;
  diagnosis: string;
  treatment: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMedicalConsultationRequest {
  historyId: number;
  date: string;
  symptoms: string;
  diagnosis: string;
  treatment: string;
  notes?: string;
}

export interface DiagnosticFile {
  id: number;
  consultationId: number;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string;
  uploadedAt: string;
}

export interface CreateDiagnosticFileRequest {
  consultationId: number;
  file: File;
  fileName?: string;
  fileType?: string;
  studyDate?: string;
  specialty?: string;
  status?: string;
}

// Interfaces para User Profile
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateUserProfileRequest {
  id: number;
  name?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
  address?: string;
}

// Interfaces para Doctor/Appointment
export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  email: string;
  availableDates: string[];
  rating?: number;
  consultationFee?: number;
}

export interface AppointmentRequest {
  doctorId: number;
  patientId: number;
  date: string;
  time: string;
  reason: string;
}

// Interfaces para Prescription
export interface Prescription {
  id: number;
  consultationId: number;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  issuedAt: string;
}

export interface CreatePrescriptionRequest {
  consultationId: number;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

// Interfaces para Diagnosis
export interface Diagnosis {
  id: number;
  medicalHistoryId: number;
  cie10Code: string;
  symptomDesc: string;
  duration: string;
  evolution: string;
  diagnosisType: string;
  isPrincipal: boolean;
  diagnosisDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDiagnosisRequest {
  medicalHistoryId: number;
  cie10Code: string;
  symptomDesc: string;
  duration: string;
  evolution: string;
  diagnosisType: string;
  isPrincipal: boolean;
  diagnosisDate: string;
}
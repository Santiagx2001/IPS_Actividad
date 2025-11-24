// src/types/api.ts

// Interfaces para respuesta de API
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Interfaces para errores
export interface ApiError {
  success: boolean;
  message: string;
  error: string;
  statusCode: number;
  timestamp?: string;
  path?: string;
}

// Interfaces para autenticación
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      email: string;
      name: string;
      role: string;
    };
  };
}

// Interfaces para filtros
export interface FilterOptions {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Interfaces para archivos
export interface FileUpload {
  file: File;
  filename?: string;
  description?: string;
}

export interface UploadedFile {
  id: number;
  filename: string;
  originalName: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
  description?: string;
}
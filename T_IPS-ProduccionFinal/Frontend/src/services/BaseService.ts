// services/BaseService.ts

import axios, { AxiosResponse } from 'axios';

export abstract class BaseService {
  protected baseURL: string;
  protected api = axios;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );
  }

  protected async get<T>(url: string): Promise<AxiosResponse<T>> {
    return this.api.get<T>(`${this.baseURL}${url}`);
  }

  protected async post<T>(url: string, data?: any): Promise<AxiosResponse<T>> {
    return this.api.post<T>(`${this.baseURL}${url}`, data);
  }

  protected async put<T>(url: string, data?: any): Promise<AxiosResponse<T>> {
    return this.api.put<T>(`${this.baseURL}${url}`, data);
  }

  protected async delete<T>(url: string): Promise<AxiosResponse<T>> {
    return this.api.delete<T>(`${this.baseURL}${url}`);
  }
}
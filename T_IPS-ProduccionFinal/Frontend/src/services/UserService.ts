// services/UserService.ts

import { BaseService } from './BaseService';
import { IUserRepository } from './interfaces/IUserRepository';

export class UserService extends BaseService implements IUserRepository {
  constructor() {
    super(import.meta.env.VITE_API_URL || 'http://localhost:4000');
  }

  async getUserProfile(token: string): Promise<any> {
    try {
      const response = await this.get('/api/user/profile');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch user profile');
    }
  }

  async updateUserProfile(userId: number, profileData: any): Promise<any> {
    try {
      const response = await this.put(`/api/user/${userId}`, profileData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update user profile');
    }
  }

  async getAllUsers(): Promise<any> {
    try {
      const response = await this.get('/api/users');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch users');
    }
  }
}
// interfaces/IUserRepository.ts
export interface IUserRepository {
  getUserProfile(token: string): Promise<any>;
  updateUserProfile(userId: number, profileData: any): Promise<any>;
  getAllUsers(): Promise<any>;
}
// interfaces/IAuthService.ts
export interface IAuthService {
  login(email: string, password: string): Promise<any>;
  register(userData: any): Promise<any>;
  registerSpecialist(specialistData: any): Promise<any>;
  verifyToken(token: string | null): Promise<any>;
  logout(): Promise<any>;
}
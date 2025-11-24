import useAuthenticatedApi from '../hooks/useAuthenticatedApi';
import axios from '../api/axios';
import { UserProfile, UpdateUserProfileRequest } from '../types/services';

export const useUserProfileService = () => {
  const api = useAuthenticatedApi();

  const getUserProfile = async (): Promise<{data: UserProfile}> => {
    try {
      const response = await api.get(`/api/User/Profile`);
      return response;
    } catch (error) {
      console.error('Error al obtener el perfil del usuario:', error);
      throw error;
    }
  };

  const updateUserProfile = async (profileData: UpdateUserProfileRequest): Promise<{data: UserProfile}> => {
    try {
      const response = await axios.put(`/User/Profile`, profileData);
      return response;
    } catch (error) {
      console.error('Error al actualizar el perfil del usuario:', error);
      throw error;
    }
  };

  return {
    getUserProfile,
    updateUserProfile,
  };
};

export default useUserProfileService;

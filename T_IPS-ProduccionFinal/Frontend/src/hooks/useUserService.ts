// hooks/useUserService.ts

import { useEffect, useState } from 'react';
import { UserService } from '../services/UserService';

export const useUserService = () => {
  const [userService] = useState(() => new UserService());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleServiceCall = async <T,>(serviceCall: () => Promise<T>): Promise<T> => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await serviceCall();
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    userService,
    loading,
    error,
    handleServiceCall
  };
};
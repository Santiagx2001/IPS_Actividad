import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

// Definición del tipo de usuario
export interface User {
  id: number;
  email: string;
  name?: string;
  role?: string;
  [key: string]: any; // Permitir propiedades adicionales
}

export interface AuthContextType {
  token: string | null;
  user: User | null;
  role: string | null;
  login: (token: string, user?: User, role?: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (roles: string[]) => boolean;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  role: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
  hasRole: () => false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Inicializar el token desde localStorage solo una vez
  useEffect(() => {
    const storedToken = localStorage.getItem("authToken");
    const storedUser = localStorage.getItem("user");
    const storedRole = localStorage.getItem("role");

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedRole) {
      setRole(storedRole);
    }

    setIsInitialized(true);
  }, []);

  const login = (newToken: string, userData?: User, userRole?: string) => {
    setToken(newToken);
    localStorage.setItem("authToken", newToken);

    if (userData) {
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    }

    if (userRole) {
      setRole(userRole);
      localStorage.setItem("role", userRole);
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    setRole(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    // Additional cleanup if needed
    try {
      await authService.logout();
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const isAuthenticated = !!token;

  const hasRole = (roles: string[]) => {
    if (!role) return false;
    return roles.includes(role);
  };

  // No renderizar hasta que el token esté inicializado
  if (!isInitialized) {
    return <div>Cargando...</div>;
  }

  return (
    <AuthContext.Provider value={{
      token,
      user,
      role,
      login,
      logout,
      isAuthenticated,
      hasRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);


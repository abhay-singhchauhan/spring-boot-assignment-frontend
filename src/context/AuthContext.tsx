import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { adminLogin, studentLogin } from '../api/auth';
import { clearAuth, getAuthRole, getToken } from '../api/client';
import type { AdminLoginRequest, StudentLoginRequest } from '../types';

interface AuthContextValue {
  token: string | null;
  role: 'ADMIN' | 'STUDENT' | null;
  isAuthenticated: boolean;
  loginAdmin: (credentials: AdminLoginRequest) => Promise<void>;
  loginStudent: (credentials: StudentLoginRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken());
  const [role, setRole] = useState<'ADMIN' | 'STUDENT' | null>(() =>
    getAuthRole(),
  );

  const loginAdmin = useCallback(async (credentials: AdminLoginRequest) => {
    const res = await adminLogin(credentials);
    setTokenState(res.accessToken);
    setRole(res.role);
  }, []);

  const loginStudent = useCallback(async (credentials: StudentLoginRequest) => {
    const res = await studentLogin(credentials);
    setTokenState(res.accessToken);
    setRole(res.role);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setTokenState(null);
    setRole(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      role,
      isAuthenticated: Boolean(token && role?.toUpperCase()),
      loginAdmin,
      loginStudent,
      logout,
    }),
    [token, role, loginAdmin, loginStudent, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}

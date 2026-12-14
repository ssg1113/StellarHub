import { useCallback } from 'react';
import type { LoginRequest, RegisterRequest } from '@/features/auth/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  clearAuthError,
  loginThunk,
  logoutThunk,
  registerThunk,
  restoreSessionThunk,
} from './authSlice';

export function useAuth() {
  const dispatch = useAppDispatch();
  const { token, user, loading, error, restoring } = useAppSelector(
    state => state.auth,
  );

  const login = useCallback(
    (credentials: LoginRequest) => dispatch(loginThunk(credentials)).unwrap(),
    [dispatch],
  );

  const register = useCallback(
    (payload: RegisterRequest) => dispatch(registerThunk(payload)).unwrap(),
    [dispatch],
  );

  const logout = useCallback(
    () => dispatch(logoutThunk()).unwrap(),
    [dispatch],
  );

  const restoreSession = useCallback(
    () => dispatch(restoreSessionThunk()).unwrap(),
    [dispatch],
  );

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return {
    isAuthenticated: Boolean(token && user),
    token,
    user,
    loading,
    error,
    restoring,
    login,
    register,
    logout,
    restoreSession,
    clearError,
  };
}

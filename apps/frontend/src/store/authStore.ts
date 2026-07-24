import { create } from 'zustand';
import { api, setAccessToken } from '../lib/api.ts';
import type { LoginResult, User } from '../lib/auth.ts';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (emailOrUsername: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

function getStoredTokens() {
  const accessToken = localStorage.getItem('accessToken');
  const refreshToken = localStorage.getItem('refreshToken');
  return { accessToken, refreshToken };
}

function storeTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  setAccessToken(accessToken);
}

function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  setAccessToken(null);
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (emailOrUsername, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post<LoginResult>('/auth/login', { emailOrUsername, password });
      if (!res.success || !res.data) {
        set({ error: res.error ?? 'Login failed', isLoading: false });
        return;
      }
      storeTokens(res.data.accessToken, res.data.refreshToken);
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ error: 'Network error', isLoading: false });
    }
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      await api.post('/auth/logout', { refreshToken }).catch(() => {});
    }
    clearTokens();
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: async () => {
    const { accessToken, refreshToken } = getStoredTokens();
    if (!accessToken) {
      if (refreshToken) {
        try {
          const res = await api.post<LoginResult>('/auth/refresh', { refreshToken });
          if (res.success && res.data) {
            storeTokens(res.data.accessToken, res.data.refreshToken);
            set({ user: res.data.user, isAuthenticated: true, isLoading: false });
            return;
          }
        } catch {
          clearTokens();
        }
      }
      set({ isLoading: false });
      return;
    }

    setAccessToken(accessToken);
    try {
      const res = await api.get<User>('/auth/me');
      if (res.success && res.data) {
        set({ user: res.data, isAuthenticated: true, isLoading: false });
        return;
      }
    } catch {
      clearTokens();
    }
    set({ isLoading: false });
  },

  clearError: () => set({ error: null }),
}));

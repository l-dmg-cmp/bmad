import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';
import { authService } from '../api/services/authService';

interface SessionState {
  user: User | null;
  token: string | null;
  profileId: number | null;
  isAdmin: boolean;
  isInitialized: boolean;
  login: (user: User, token: string, profileId?: number) => void;
  logout: () => Promise<void>;
  setToken: (token: string) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      profileId: null,
      isAdmin: false,
      isInitialized: false,
      login: (user, token, profileId) => set({ user, token, profileId: profileId || null, isAdmin: user.role === 'admin', isInitialized: true }),
      logout: async () => {
        try {
          await authService.logout();
        } finally {
          set({ user: null, token: null, profileId: null, isAdmin: false, isInitialized: false });
        }
      },
      setToken: (token) => set({ token }),
    }),
    {
      name: 'session-storage', // unique name
    }
  )
);
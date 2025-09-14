import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../components/organisms';
import { authService } from '../api/services/authService';

interface SessionState {
  user: User | null;
  token: string | null;
  isAdmin: boolean;
  login: (user: User, token: string) => void;
  logout: () => Promise<void>;
  setToken: (token: string) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAdmin: false,
      login: (user, token) => set({ user, token, isAdmin: user.role === 'admin' }),
      logout: async () => {
        try {
          await authService.logout();
        } finally {
          set({ user: null, token: null, isAdmin: false });
        }
      },
      setToken: (token) => set({ token }),
    }),
    {
      name: 'session-storage', // unique name
    }
  )
);
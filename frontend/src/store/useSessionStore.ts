import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../components/organisms';

interface SessionState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      login: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'session-storage', // unique name
    }
  )
);
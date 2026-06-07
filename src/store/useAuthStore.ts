import { create } from 'zustand';
import { User } from '@shared/types';
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user: User) => {
    localStorage.setItem('aura_user_id', user.id);
    localStorage.setItem('aura_auth', 'true');
    set({ user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('aura_user_id');
    localStorage.removeItem('aura_auth');
    set({ user: null, isAuthenticated: false });
  },
  updateUser: (updates: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null
    }));
  },
}));
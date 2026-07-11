import { create } from 'zustand';
import { User } from '../types/user';

interface AuthState { user: User | null; logout: () => void; }

const MOCK_USER: User = {
  id: 'user_1', name: 'Prakhar Raj', email: 'prakhar@example.com', age: 24, bloodType: 'O+', weight: 72, height: 178,
  emergencyContact: { name: 'Jane Doe', phone: '+1 234 567 8900', relationship: 'Family' },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: MOCK_USER,
  logout: () => set({ user: null }),
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Customer } from './types';

interface AuthState {
    token: string | null;
    customer: Customer | null;
    login: (token: string, customer: Customer) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            customer: null,
            login: (token, customer) => set({ token, customer }),
            logout: () => set({ token: null, customer: null }),
        }),
        { name: 'auth-storage' }
    )
);

export const getToken = () => useAuthStore.getState().token;
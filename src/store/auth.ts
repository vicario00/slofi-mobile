import { create } from "zustand";

interface AuthStore {
  token: string | null;
  isHydrating: boolean;
  setToken: (token: string) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  isHydrating: true,
  setToken: (token) => set({ token, isHydrating: false }),
  clear: () => set({ token: null, isHydrating: false }),
}));

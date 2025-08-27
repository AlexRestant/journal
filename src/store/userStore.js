import { create } from "zustand";

export const useUserStore = create((set) => ({
  id: null,
  role: null,
  setId: (id) => set({ id }),
  setRole: (role) => set({ role }),
}));

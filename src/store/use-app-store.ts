import { create } from 'zustand';

interface AppState {
    isSidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
    isSidebarOpen: false,
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),
}));

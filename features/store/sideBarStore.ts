import { create } from "zustand";

type SideBarState = {
  isOpen: boolean;
  toggle: () => void;
  showSideBar: () => void;
  closeSideBar: () => void;
};

export const useContextStore = create<SideBarState>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  showSideBar: () => set((state) => ({ isOpen: true })),
  closeSideBar: () => set((state) => ({ isOpen: false })),
}));

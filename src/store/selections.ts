import { create } from "zustand";

interface SelectionStore {
  selections: Record<number, number>;
  renew: (index: number, x: number) => void;
}

export const useSelectionStore = create<SelectionStore>((set) => ({
  selections: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
  renew: (index, x) =>
    set((state) => ({
      selections: { ...state.selections, [index]: x },
    })),
}));

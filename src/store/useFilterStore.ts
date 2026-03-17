import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FilterState {
  filters: string[];
  addFilter: (filter: string) => void;
  removeFilter: (filter: string) => void;
  clearFilters: () => void;
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      filters: [],
      addFilter: (filter) => 
        set((state) => ({
          filters: state.filters.includes(filter) 
            ? state.filters 
            : [...state.filters, filter]
        })),
      removeFilter: (filter) =>
        set((state) => ({
          filters: state.filters.filter((f) => f !== filter)
        })),
      clearFilters: () => set({ filters: [] }),
    }),
    { name: 'job-filters' } // Perspective middleware for local storage
  )
);
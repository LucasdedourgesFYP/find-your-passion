import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { SearchFilters } from '@/types';

interface FilterStore {
  filters: SearchFilters;
  savedFilters: Array<{ name: string; filters: SearchFilters }>;
  isLoading: boolean;

  // Actions
  setFilters: (filters: SearchFilters) => void;
  updateFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  clearFilters: () => void;
  resetFilter: (key: keyof SearchFilters) => void;
  
  // Saved filters
  saveFilterSet: (name: string, filters: SearchFilters) => void;
  deleteFilterSet: (name: string) => void;
  loadFilterSet: (name: string) => void;
  
  // Utils
  getActiveFilterCount: () => number;
  hasActiveFilters: () => boolean;
  validateFilters: () => boolean;
}

const defaultFilters: SearchFilters = {
  categories: undefined,
  priceRange: undefined,
  date: undefined,
  timeOfDay: undefined,
  duration: undefined,
  difficulty: undefined,
  location: undefined,
  sortBy: 'relevance',
  sortOrder: 'desc',
};

export const useFilterStore = create<FilterStore>()(
  persist(
    (set, get) => ({
      filters: defaultFilters,
      savedFilters: [],
      isLoading: false,

      // Actions
      setFilters: (filters: SearchFilters) => set({ filters }),

      updateFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value,
          },
        }));
      },

      clearFilters: () => set({ filters: defaultFilters }),

      resetFilter: (key: keyof SearchFilters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: defaultFilters[key],
          },
        }));
      },

      // Saved filters
      saveFilterSet: (name: string, filters: SearchFilters) => {
        set((state) => {
          const existingIndex = state.savedFilters.findIndex((f) => f.name === name);
          const newFilterSet = { name, filters };
          
          if (existingIndex >= 0) {
            const newSavedFilters = [...state.savedFilters];
            newSavedFilters[existingIndex] = newFilterSet;
            return { savedFilters: newSavedFilters };
          } else {
            return { savedFilters: [...state.savedFilters, newFilterSet] };
          }
        });
      },

      deleteFilterSet: (name: string) => {
        set((state) => ({
          savedFilters: state.savedFilters.filter((f) => f.name !== name),
        }));
      },

      loadFilterSet: (name: string) => {
        const filterSet = get().savedFilters.find((f) => f.name === name);
        if (filterSet) {
          set({ filters: filterSet.filters });
        }
      },

      // Utils
      getActiveFilterCount: () => {
        const filters = get().filters;
        let count = 0;
        
        if (filters.categories && filters.categories.length > 0) count++;
        if (filters.priceRange) count++;
        if (filters.date) count++;
        if (filters.timeOfDay) count++;
        if (filters.duration) count++;
        if (filters.difficulty && filters.difficulty.length > 0) count++;
        if (filters.location) count++;
        if (filters.sortBy && filters.sortBy !== 'relevance') count++;
        
        return count;
      },

      hasActiveFilters: () => {
        return get().getActiveFilterCount() > 0;
      },

      validateFilters: () => {
        const filters = get().filters;
        
        // Validate price range
        if (filters.priceRange) {
          const [min, max] = filters.priceRange;
          if (min < 0 || max < 0 || min > max) {
            return false;
          }
        }
        
        // Validate duration range
        if (filters.duration) {
          const [min, max] = filters.duration;
          if (min < 0 || max < 0 || min > max) {
            return false;
          }
        }
        
        // Validate location radius
        if (filters.location && filters.location.radius <= 0) {
          return false;
        }
        
        return true;
      },
    }),
    {
      name: 'filter-storage',
      version: 1,
    }
  )
);

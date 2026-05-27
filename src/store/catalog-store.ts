import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product, FilterState, ComparisonItem, Industry, SortOption } from '@/types';

interface CatalogState {
  // Фильтры
  filters: FilterState;
  
  // Сортировка
  sortOption: SortOption;
  
  // Сравнение товаров
  comparisonItems: ComparisonItem[];
  
  // Избранные товары
  favorites: string[];
  
  // Пагинация
  currentPage: number;
  itemsPerPage: number;
  
  // Actions
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setSortOption: (option: SortOption) => void;
  addToComparison: (product: Product) => void;
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  toggleFavorite: (productId: string) => void;
  setCurrentPage: (page: number) => void;
}

const defaultFilters: FilterState = {
  industry: [],
  category: [],
  manufacturerType: [],
  specifications: {},
  availability: [],
  priceRange: {
    min: 0,
    max: 1000000000,
  },
};

const defaultSortOption: SortOption = {
  value: 'name_asc',
  label: 'По названию (А-Я)',
  field: 'name',
  order: 'asc',
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set, get) => ({
      // Initial state
      filters: defaultFilters,
      sortOption: defaultSortOption,
      comparisonItems: [],
      favorites: [],
      currentPage: 1,
      itemsPerPage: 24,
      
      // Set filters
      setFilters: (newFilters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            ...newFilters,
            // Merge specifications properly
            specifications: newFilters.specifications 
              ? { ...state.filters.specifications, ...newFilters.specifications }
              : state.filters.specifications,
          },
          currentPage: 1, // Reset page on filter change
        }));
      },
      
      // Reset filters
      resetFilters: () => {
        set({
          filters: defaultFilters,
          currentPage: 1,
        });
      },
      
      // Set sort option
      setSortOption: (option) => {
        set({ sortOption: option, currentPage: 1 });
      },
      
      // Add to comparison (max 4 items)
      addToComparison: (product) => {
        const { comparisonItems } = get();
        
        if (comparisonItems.length >= 4) {
          console.warn('Maximum 4 items can be compared');
          return;
        }
        
        if (comparisonItems.some(item => item.product.id === product.id)) {
          return; // Already in comparison
        }
        
        set({
          comparisonItems: [
            ...comparisonItems,
            { product, addedAt: new Date() },
          ],
        });
      },
      
      // Remove from comparison
      removeFromComparison: (productId) => {
        set((state) => ({
          comparisonItems: state.comparisonItems.filter(
            item => item.product.id !== productId
          ),
        }));
      },
      
      // Clear comparison
      clearComparison: () => {
        set({ comparisonItems: [] });
      },
      
      // Toggle favorite
      toggleFavorite: (productId) => {
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter(id => id !== productId)
            : [...state.favorites, productId],
        }));
      },
      
      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page });
      },
    }),
    {
      name: 'smt-catalog-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        filters: state.filters,
        sortOption: state.sortOption,
        comparisonItems: state.comparisonItems,
        favorites: state.favorites,
      }),
    }
  )
);

// Selectors for optimized re-renders
export const selectFilters = (state: CatalogState) => state.filters;
export const selectComparisonItems = (state: CatalogState) => state.comparisonItems;
export const selectFavorites = (state: CatalogState) => state.favorites;
export const selectHasActiveFilters = (state: CatalogState) => {
  const { filters } = state;
  return (
    filters.industry.length > 0 ||
    filters.category.length > 0 ||
    filters.manufacturerType.length > 0 ||
    Object.keys(filters.specifications).length > 0 ||
    filters.availability.length > 0
  );
};

import { useReducer, useEffect } from 'react';
import { RowSelectionState } from '@tanstack/react-table';
import { useDebounceValue } from '@/hooks/use-debounce-value';

/**
 * DATATABLE REDUCER - Centralized State Management
 * 
 * Server-side table için tüm state'i tek yerden yönetir:
 * - Pagination (currentPage, pageSize)
 * - Sorting (sortBy, sortOrder)
 * - Filtering (filters object - herhangi bir key/value eklenebilir)
 * - Row Selection (hangi satırlar seçili)
 * - Column Resizing (resize modunda mı)
 * 
 * Debouncing: Filter değişikliklerini 500ms bekletip sonra API'ye gönderir
 * 
 * Kullanımı:
 * const { state, dispatch, debouncedFilters } = useDataTableReducer({ defaultPageSize: 10 });
 */

export interface DataTableState {
  currentPage: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters: Record<string, string>;
  rowSelection: RowSelectionState;
}

export type DataTableAction =
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_PAGE_SIZE'; payload: number }
  | { type: 'SET_SORT'; payload: { sortBy?: string; sortOrder?: 'asc' | 'desc' } }
  | { type: 'SET_FILTER'; payload: { columnId: string; value: string } }
  | { type: 'SET_FILTERS'; payload: Record<string, string> }
  | { type: 'SET_ROW_SELECTION'; payload: RowSelectionState }
  | { type: 'SET_IS_RESIZING'; payload: boolean }
  | { type: 'RESET_TO_FIRST_PAGE' };

export function dataTableReducer(state: DataTableState, action: DataTableAction): DataTableState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.payload, currentPage: 1 };
    
    case 'SET_SORT':
      return { ...state, ...action.payload, currentPage: 1 };
    
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.columnId]: action.payload.value },
      };
    
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    
    case 'SET_ROW_SELECTION':
      return { ...state, rowSelection: action.payload };
    
    case 'RESET_TO_FIRST_PAGE':
      return { ...state, currentPage: 1 };
    
    default:
      return state;
  }
}

export interface UseDataTableReducerProps {
  defaultPageSize?: number;
}

export function useDataTableReducer({ defaultPageSize = 10 }: UseDataTableReducerProps = {}) {
  const [state, dispatch] = useReducer(dataTableReducer, {
    currentPage: 1,
    pageSize: defaultPageSize,
    sortBy: undefined,
    sortOrder: undefined,
    filters: {},
    rowSelection: {},
  });

  // Debounced filters for API calls
  const [debouncedFilters] = useDebounceValue(state.filters, 500);

  // Reset to first page when filters change
  useEffect(() => {
    dispatch({ type: 'RESET_TO_FIRST_PAGE' });
  }, [debouncedFilters]);

  // Global mouse up handler for resizing
  useEffect(() => {
    const handleMouseUp = () => dispatch({ type: 'SET_IS_RESIZING', payload: false });
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return {
    state,
    dispatch,
    debouncedFilters,
  };
}

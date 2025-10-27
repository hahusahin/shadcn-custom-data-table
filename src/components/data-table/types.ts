import { ColumnDef } from '@tanstack/react-table';

/**
 * DATATABLE TYPES - Tüm Tiplerin Merkezi
 * 
 * Bu dosya tüm DataTable component'lerinin kullandığı type'ları içerir.
 */

// DataTable Konfigürasyonu - Hangi özellikler aktif olacak?
export interface DataTableConfig {
  enableRowSelection?: boolean;      // Checkbox'larla satır seçimi
  enableSorting?: boolean;            // Kolon başlıklarına tıklayınca sıralama
  enableFiltering?: boolean;          // Filter row göster
  enableColumnResizing?: boolean;     // Kolon genişliklerini değiştirme
  enableFilterRow?: boolean;          // Her kolonun altında filter input'u
  pageSize?: number;                  // Başlangıç sayfa boyutu
  pageSizeOptions?: number[];         // Kullanıcının seçebileceği sayfa boyutları
}

// Server-side API parametreleri - Backend'e ne gönderiyoruz?
export interface ServerSideParams {
  currentPage: number;              // Hangi sayfa? (1, 2, 3...)
  pageSize: number;                 // Sayfada kaç kayıt?
  sortBy?: string;                  // Hangi kolona göre sıralı? (örn: "firstName")
  sortOrder?: 'asc' | 'desc';       // Artan mı azalan mı?
  filters: Record<string, string>;  // Filtreler { firstName: "Ali", role: "Developer" }
}

// Backend'den dönen yanıt - API Response structure
export interface PaginatedResponse<TData> {
  data: TData[];        // Kayıtlar (bu sayfadaki)
  totalCount: number;   // Toplam kayıt sayısı (tüm sayfalarda)
  currentPage: number;  // Şu anki sayfa numarası
  pageSize: number;     // Sayfa başına kayıt sayısı
}

// Column definition with additional metadata
export interface DataTableColumn<TData> extends Omit<ColumnDef<TData>, 'id'> {
  id: string;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableResizing?: boolean;
  minWidth?: number;
  maxWidth?: number;
  defaultWidth?: number;
}

// Filter state
export interface FilterState {
  [key: string]: string;
}

// Sort state
export interface SortState {
  columnId: string;
  direction: 'asc' | 'desc';
}

// DataTable Props
export interface DataTableProps<TData> {
  columns: DataTableColumn<TData>[];
  fetchData: (params: ServerSideParams) => Promise<PaginatedResponse<TData>>;
  config?: DataTableConfig;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  className?: string;
}

// Loading state
export interface LoadingOverlayProps {
  isLoading: boolean;
  children: React.ReactNode;
}

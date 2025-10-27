"use client";

import React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  ColumnFiltersState,
  PaginationState,
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableConfig } from "./types";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useDebounceValue } from "@/hooks/use-debounce-value";
import { DataTableView } from "./data-table-view";

/**
 * DATATABLE CLIENT - Client-Side Pagination/Sorting/Filtering
 * 
 * Nasıl çalışır:
 * 1. TanStack Table'ı AUTOMATIC mode'da kullanır (getSortedRowModel, getFilteredRowModel)
 * 2. Tüm data client'a gelir, TanStack Table hepsini memory'de işler
 * 3. API'ye sadece ilk yüklemede istek atar, sonra local state
 * 4. Render'ı DataTableView'e devreder
 */

interface DataTableClientProps<TData> {
  columns: ColumnDef<TData, unknown>[];
  data: TData[]; // Plain array - all data loaded at once
  isLoading?: boolean;
  config?: DataTableConfig;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  className?: string;
  title?: string;
  enableSearch?: boolean;
  filterSlot?: React.ReactNode;
}

export function DataTableClient<TData extends { id: string }>({
  columns,
  data = [],
  isLoading = false,
  config = {},
  onRowSelectionChange,
  className,
  title,
  enableSearch = true,
  filterSlot, // Yeni prop
}: DataTableClientProps<TData>) {
  // Default configuration
  const {
    enableRowSelection = true,
    enableSorting = true,
    enableColumnResizing = true,
    enableFilterRow = true,
    pageSizeOptions = [10, 20, 50, 100],
  } = config;

  // Client-side state - TanStack Table will handle all operations
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: config.pageSize || 10,
  });
  const [rowSelection, setRowSelection] = React.useState({});
  const [filters, setFilters] = React.useState<Record<string, string>>({});
  const [searchValue, setSearchValue] = React.useState("");
  const [debouncedSearch] = useDebounceValue(searchValue, 500);

  // Use debounced search as global filter
  const globalFilter = debouncedSearch;

  // Column definitions with selection checkbox
  const tableColumns = React.useMemo<ColumnDef<TData, unknown>[]>(() => {
    const cols: ColumnDef<TData, unknown>[] = [];

    // Add left-most selection column if enabled
    if (enableRowSelection) {
      cols.push({
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value: boolean) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
            className="mx-auto"
          />
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value: boolean) => row.toggleSelected(!!value)}
              aria-label="Select row"
            />
          </div>
        ),
        enableSorting: false,
        enableColumnFilter: false,
        enableResizing: false,
        size: 50,
      });
    }

    return [...cols, ...columns];
  }, [columns, enableRowSelection]);

  // Sync filters object with TanStack Table column filters
  React.useEffect(() => {
    const newColumnFilters = Object.entries(filters)
      .filter(([, value]) => value !== "")
      .map(([id, value]) => ({ id, value }));
    setColumnFilters(newColumnFilters);
  }, [filters]);

  // Initialize table with automatic client-side features
  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    // Automatic client-side operations
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    // State
    state: {
      sorting,
      columnFilters,
      pagination,
      rowSelection,
      globalFilter,
    },
    // State updaters
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    // Config
    enableRowSelection,
    enableColumnResizing,
    columnResizeMode: "onChange",
  });

  // Handle sorting - TanStack Table manages the state
  const handleSort = (columnId: string) => {
    if (!enableSorting) return;

    const currentSort = sorting.find((s) => s.id === columnId);
    if (!currentSort) {
      setSorting([{ id: columnId, desc: false }]);
    } else if (!currentSort.desc) {
      setSorting([{ id: columnId, desc: true }]);
    } else {
      setSorting([]);
    }
  };

  // Notify parent of selection changes
  React.useEffect(() => {
    if (onRowSelectionChange) {
      const selectedRows = table
        .getSelectedRowModel()
        .rows.map((row) => row.original);
      onRowSelectionChange(selectedRows);
    }
  }, [rowSelection, table, onRowSelectionChange]);

  // Calculate current page info
  const totalPages = table.getPageCount();
  const currentPage = pagination.pageIndex + 1;
  const totalCount = table.getFilteredRowModel().rows.length;

  // Get current sort info for View component
  const currentSort = sorting[0]; // We only support single column sorting
  const sortBy = currentSort?.id;
  const sortOrder = currentSort?.desc ? "desc" : "asc";

  // Toolbar actions (search + filter slot)
  const toolbarActions = (
    <div className="flex items-center gap-4 ml-auto">
      {filterSlot}
      {enableSearch && (
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Arama yap..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-9"
          />
        </div>
      )}
    </div>
  );

  return (
    <DataTableView
      table={table}
      isLoading={isLoading}
      className={className}
      title={title}
      toolbarActions={toolbarActions}
      enableFilterRow={enableFilterRow}
      enableColumnResizing={enableColumnResizing}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSort={handleSort}
      filters={filters}
      onFilterChange={(columnId, value) =>
        setFilters((prev) => ({ ...prev, [columnId]: value }))
      }
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pagination.pageSize}
      totalCount={totalCount}
      pageSizeOptions={pageSizeOptions}
      onPageChange={(page) =>
        setPagination((old) => ({ ...old, pageIndex: page - 1 }))
      }
      onPageSizeChange={(size) =>
        setPagination({ pageIndex: 0, pageSize: size })
      }
    />
  );
}

"use client";

import React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableConfig, PaginatedResponse } from "./types";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { DataTableState, DataTableAction } from "./use-data-table-reducer";
import { Dispatch } from "react";
import { DataTableView } from "./data-table-view";

/**
 * DATATABLE SERVER - Server-Side Pagination/Sorting/Filtering
 *
 * Nasıl çalışır:
 * 1. TanStack Table'ı MANUAL mode'da kullanır (manualPagination: true)
 * 2. State'i reducer'dan alır (useDataTableReducer hook'u ile)
 * 3. Her state değişikliğinde API'ye yeni istek atar
 * 4. Render'ı DataTableView'e devreder
 */

interface DataTableServerProps<TData> {
  columns: ColumnDef<TData, unknown>[];
  data?: PaginatedResponse<TData>;
  isLoading?: boolean;
  config?: DataTableConfig;
  state: DataTableState;
  dispatch: Dispatch<DataTableAction>;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  className?: string;
  title?: string;
  enableSearch?: boolean;
  filterSlot?: React.ReactNode;
}

export function DataTableServer<TData extends { id: string }>({
  columns,
  data = { data: [], totalCount: 0, currentPage: 1, pageSize: 10 },
  isLoading = false,
  config = {},
  state,
  dispatch,
  onRowSelectionChange,
  className,
  title,
  enableSearch = true,
  filterSlot, // Yeni prop
}: DataTableServerProps<TData>) {
  // Default configuration
  const {
    enableRowSelection = true,
    enableSorting = true,
    enableColumnResizing = true,
    enableFilterRow = true,
    pageSizeOptions = [10, 20, 50, 100],
  } = config;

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
            className="mx-auto border-gray-400"
          />
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value: boolean) => row.toggleSelected(!!value)}
              aria-label="Select row"
              className="border-gray-400"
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

  // Calculate total pages
  const totalPages = React.useMemo(() => {
    return Math.ceil((data?.totalCount ?? 0) / (data?.pageSize ?? 1));
  }, [data?.totalCount, data?.pageSize]);

  // Initialize table
  const table = useReactTable({
    data: data?.data ?? [],
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: totalPages,
    state: {
      rowSelection: state.rowSelection,
    },
    enableRowSelection,
    onRowSelectionChange: (updater) => {
      const newSelection =
        typeof updater === "function" ? updater(state.rowSelection) : updater;
      dispatch({ type: "SET_ROW_SELECTION", payload: newSelection });
    },
    enableColumnResizing,
    columnResizeMode: "onChange",
  });

  // Handle sorting
  const handleSort = (columnId: string) => {
    if (!enableSorting) return;

    if (state.sortBy === columnId) {
      if (state.sortOrder === "asc") {
        dispatch({
          type: "SET_SORT",
          payload: { sortBy: columnId, sortOrder: "desc" },
        });
      } else {
        dispatch({
          type: "SET_SORT",
          payload: { sortBy: undefined, sortOrder: undefined },
        });
      }
    } else {
      dispatch({
        type: "SET_SORT",
        payload: { sortBy: columnId, sortOrder: "asc" },
      });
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
  }, [state.rowSelection, table, onRowSelectionChange]);

  // Toolbar actions (search + filter slot)
  const toolbarActions = (
    <div className="flex items-center gap-2 ml-auto">
      {filterSlot}
      {enableSearch && (
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Arama yap..."
            value={state.filters._search || ""}
            onChange={(e) =>
              dispatch({
                type: "SET_FILTER",
                payload: { columnId: "_search", value: e.target.value },
              })
            }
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
      sortBy={state.sortBy}
      sortOrder={state.sortOrder}
      onSort={handleSort}
      filters={state.filters}
      onFilterChange={(columnId, value) =>
        dispatch({ type: "SET_FILTER", payload: { columnId, value } })
      }
      currentPage={state.currentPage}
      totalPages={totalPages}
      pageSize={state.pageSize}
      totalCount={data.totalCount}
      pageSizeOptions={pageSizeOptions}
      onPageChange={(page) => dispatch({ type: "SET_PAGE", payload: page })}
      onPageSizeChange={(size) =>
        dispatch({ type: "SET_PAGE_SIZE", payload: size })
      }
    />
  );
}

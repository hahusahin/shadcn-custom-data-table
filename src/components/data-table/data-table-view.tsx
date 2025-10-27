"use client";

import React from "react";
import { flexRender, Table as TanStackTable } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoadingOverlay } from "./loading-overlay";
import { FilterRow } from "./filter-row";
import { PaginationControls } from "./pagination-controls";

export interface DataTableViewProps<TData> {
  table: TanStackTable<TData>;
  isLoading?: boolean;
  className?: string;

  // Toolbar props
  title?: React.ReactNode;
  toolbarActions?: React.ReactNode;

  // Feature flags
  enableFilterRow?: boolean;
  enableColumnResizing?: boolean;

  // Sorting props (for server-side)
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (columnId: string) => void;

  // Filter props
  filters?: Record<string, string>;
  onFilterChange?: (columnId: string, value: string) => void;

  // Pagination props
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  pageSizeOptions?: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

/**
 * DATATABLE VIEW - Saf Görünüm Komponenti
 *
 * Bu component sadece UI render eder, hiçbir state yönetmez.
 * Hem DataTableServer hem DataTableClient bunu kullanır.
 *
 * Avantajı: Style değişiklikleri tek yerden yapılır, her iki tabloya yansır.
 *
 * Aldığı props:
 * - table: TanStack Table instance (server veya client'tan gelir)
 * - onSort, onFilterChange: Event handler'lar (parent'tan gelir)
 * - currentPage, totalPages: Pagination bilgileri
 */
export function DataTableView<TData>({
  table,
  isLoading = false,
  className,
  title,
  toolbarActions,
  enableFilterRow = true,
  enableColumnResizing = true,
  sortBy,
  sortOrder,
  onSort,
  filters = {},
  onFilterChange,
  currentPage,
  totalPages,
  pageSize,
  totalCount,
  pageSizeOptions = [10, 20, 50, 100],
  onPageChange,
  onPageSizeChange,
}: DataTableViewProps<TData>) {
  const tableColumns = table.getAllColumns();
  
  // Check if any column is being resized (from TanStack Table state)
  const isAnyColumnResizing = tableColumns.some(col => col.getIsResizing());

  return (
    <div className={cn("space-y-4", className)}>
      <LoadingOverlay isLoading={isLoading}>
        {/* White wrapper for entire table component */}
        <div className="rounded-md bg-white p-3">
          {/* Toolbar */}
          {(title || toolbarActions) && (
            <div className="flex items-center justify-between gap-4 mb-4">
              {title && typeof title === "string" ? (
                <h2 className="text-lg font-semibold">{title}</h2>
              ) : (
                title
              )}
              {toolbarActions}
            </div>
          )}

          {/* Table */}
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <React.Fragment key={headerGroup.id}>
                  {/* Column Headers Row */}
                  <TableRow>
                    {headerGroup.headers.map((header) => {
                      const canSort =
                        header.column.columnDef.enableSorting !== false &&
                        onSort !== undefined;
                      const isSorted = sortBy === header.column.id;

                      return (
                        <TableHead
                          key={header.id}
                          style={{
                            width: header.getSize(),
                            position: "relative",
                          }}
                          className="bg-white border-r last:border-r-0 group"
                        >
                          <div
                            className={cn(
                              "flex justify-between items-center gap-2",
                              canSort &&
                                header.column.id !== "select" &&
                                "cursor-pointer select-none"
                            )}
                            onClick={() =>
                              canSort &&
                              header.column.id !== "select" &&
                              !isAnyColumnResizing &&
                              onSort?.(header.column.id)
                            }
                          >
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}

                            {canSort && header.column.id !== "select" && (
                              <span>
                                {!isSorted && (
                                  <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                                )}
                                {isSorted && sortOrder === "asc" && (
                                  <ArrowUp className="h-4 w-4" />
                                )}
                                {isSorted && sortOrder === "desc" && (
                                  <ArrowDown className="h-4 w-4" />
                                )}
                              </span>
                            )}
                          </div>

                          {/* Column resizer */}
                          {enableColumnResizing &&
                            header.column.getCanResize() &&
                            header.column.id !== "select" &&
                            header.column.id !== "actions" && (
                              <div
                                onMouseDown={header.getResizeHandler()}
                                onTouchStart={header.getResizeHandler()}
                                className={cn(
                                  "absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-[#DDE2F7] transition-colors",
                                  header.column.getIsResizing() &&
                                    "bg-[#DDE2F7]"
                                )}
                                onClick={(e) => e.stopPropagation()}
                              />
                            )}
                        </TableHead>
                      );
                    })}
                  </TableRow>

                  {/* Filter Row */}
                  {enableFilterRow && onFilterChange && (
                    <TableRow className="hover:bg-transparent">
                      <FilterRow
                        columns={tableColumns}
                        onFilterChange={onFilterChange}
                        filters={filters}
                      />
                    </TableRow>
                  )}
                </React.Fragment>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row, index) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                    className={index % 2 === 1 ? "bg-white" : "bg-[#EDF0FA]"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        style={{
                          width: cell.column.getSize(),
                        }}
                        className="border-r last:border-r-0"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : !isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={tableColumns.length}
                    className="h-24 text-center"
                  >
                    Sonuç bulunamadı.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="mt-4">
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalCount={totalCount}
              pageSizeOptions={pageSizeOptions}
              onPageChange={onPageChange}
              onPageSizeChange={onPageSizeChange}
            />
          </div>
        </div>
      </LoadingOverlay>
    </div>
  );
}

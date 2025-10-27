"use client";

import React from "react";
import {
  DataTableServer,
  FilterDrawer,
  useDataTableReducer,
} from "@/components/data-table";
import { DataTableConfig } from "@/components/data-table/types";
import { Employee } from "@/lib/mockDataTableApi";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { useGetEmployees } from "./use-get-paginated-employees";
import Link from "next/link";

// Configuration for the DataTable
const config: DataTableConfig = {
  enableRowSelection: true,
  enableSorting: true,
  enableFiltering: true,
  enableColumnResizing: true,
  enableFilterRow: true,
  pageSize: 5,
  pageSizeOptions: [5, 10, 20, 50],
};

export default function EmployeesServer() {
  const [selectedRows, setSelectedRows] = React.useState<Employee[]>([]);

  // Define columns for the employee table
  const columns = React.useMemo<ColumnDef<Employee, unknown>[]>(
    () => [
      {
        id: "personnelNo",
        accessorKey: "personnelNo",
        header: "Personel No",
        size: 130,
      },
      {
        id: "username",
        accessorKey: "username",
        header: "Kullanıcı Adı",
        size: 150,
      },
      {
        id: "email",
        accessorKey: "email",
        header: "Email",
        size: 200,
      },
      {
        id: "firstName",
        accessorKey: "firstName",
        header: "Adı",
        size: 120,
      },
      {
        id: "lastName",
        accessorKey: "lastName",
        header: "Soyadı",
        size: 120,
      },
      {
        id: "role",
        accessorKey: "role",
        header: "Rol",
        size: 180,
      },
      {
        id: "teamCount",
        accessorKey: "teamCount",
        header: "Kısım",
        size: 100,
        cell: ({ row }) => (
          <div className="text-center">{row.original.teamCount}</div>
        ),
      },
      {
        id: "actions",
        header: "",
        size: 50,
        enableSorting: false,
        enableColumnFilter: false,
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => console.log("Edit:", row.original)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive"
              onClick={() => console.log("Delete:", row.original)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ),
      },
    ],
    []
  );

  // Manage table state with reducer
  const { state, dispatch, debouncedFilters } = useDataTableReducer({
    defaultPageSize: config.pageSize,
  });

  // Fetch employees data
  const { data, isFetching } = useGetEmployees({
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
    filters: debouncedFilters,
  });

  return (
    <div className="container mx-auto p-4 bg-gray-50 h-dvh">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold tracking-tight">
            Çalışan Yönetimi
          </h1>
          <Link href="/employees/client">
            <Button variant="outline" size="sm">
              Client-Side Versiyonu
            </Button>
          </Link>
        </div>
      </div>

      <DataTableServer
        columns={columns}
        data={data}
        isLoading={isFetching}
        config={config}
        state={state}
        dispatch={dispatch}
        onRowSelectionChange={setSelectedRows}
        title="Kullanıcı Listesi - Server Side Pagination"
        filterSlot={
          <FilterDrawer
            filters={state.filters}
            onFilterChange={(filters) =>
              dispatch({ type: "SET_FILTERS", payload: filters })
            }
          />
        }
      />

      {selectedRows.length > 0 && (
        <div className="mt-4 rounded-lg bg-muted p-4">
          <h3 className="font-semibold">
            Seçili Satırlar ({selectedRows.length}):
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {selectedRows.map((row) => (
              <span
                key={row.id}
                className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {row.firstName} {row.lastName}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

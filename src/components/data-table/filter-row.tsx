import React from 'react';
import { Input } from '@/components/ui/input';
import { Column } from '@tanstack/react-table';
import { TableCell } from '@/components/ui/table';
import { Search } from 'lucide-react';

interface FilterRowProps<TData> {
  columns: Column<TData, unknown>[];
  onFilterChange: (columnId: string, value: string) => void;
  filters: Record<string, string>;
}

export function FilterRow<TData>({ columns, onFilterChange, filters }: FilterRowProps<TData>) {
  return (
    <>
      {columns.map((column) => {
        const columnDef = column.columnDef;
        const canFilter = columnDef.enableColumnFilter !== false;

        return (
          <TableCell 
            key={column.id} 
            style={{ width: column.getSize() }} 
            className="p-2 border-r last:border-r-0 bg-white"
          >
            {canFilter && column.id !== 'select' && column.id !== 'actions' ? (
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  variant="borderless"
                  placeholder="Ara"
                  value={filters[column.id] || ''}
                  onChange={(e) => onFilterChange(column.id, e.target.value)}
                  className="pl-7 text-xs placeholder:text-muted-foreground/50"
                />
              </div>
            ) : null}
          </TableCell>
        );
      })}
    </>
  );
}

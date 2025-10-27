import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Filter, X } from "lucide-react";

interface FilterDrawerProps {
  filters: Record<string, string>;
  onFilterChange: (filters: Record<string, string>) => void;
}

export function FilterDrawer({ filters, onFilterChange }: FilterDrawerProps) {
  const [localFilters, setLocalFilters] = React.useState(filters);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleApplyFilters = () => {
    onFilterChange(localFilters);
    setOpen(false);
  };

  const handleClearFilters = () => {
    const clearedFilters: Record<string, string> = {};
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFilterCount = Object.values(filters).filter((v) => v).length;

  return (
    <Drawer open={open} onOpenChange={setOpen} direction="right">
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          {activeFilterCount > 0 && (
            <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Çalışan Filtreleri</DrawerTitle>
          <DrawerDescription>
            Çalışan listesini filtrelemek için aşağıdaki alanları kullanın.
          </DrawerDescription>
        </DrawerHeader>

        <div className="mt-6 space-y-4 px-4">
          <div className="space-y-2">
            <label htmlFor="filter-personnelNo" className="text-sm font-medium">
              Personel No
            </label>
            <Input
              id="filter-personnelNo"
              placeholder="Personel No ara..."
              value={localFilters.personnelNo || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  personnelNo: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-firstName" className="text-sm font-medium">
              Adı
            </label>
            <Input
              id="filter-firstName"
              placeholder="Ad ara..."
              value={localFilters.firstName || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, firstName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-lastName" className="text-sm font-medium">
              Soyadı
            </label>
            <Input
              id="filter-lastName"
              placeholder="Soyad ara..."
              value={localFilters.lastName || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, lastName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="filter-email"
              placeholder="Email ara..."
              value={localFilters.email || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, email: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-role" className="text-sm font-medium">
              Rol
            </label>
            <Input
              id="filter-role"
              placeholder="Rol ara..."
              value={localFilters.role || ""}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, role: e.target.value })
              }
            />
          </div>
        </div>

        <div className="mt-6 flex gap-2 px-4 pb-4">
          <Button onClick={handleApplyFilters} className="flex-1">
            Uygula
          </Button>
          <Button
            onClick={handleClearFilters}
            variant="outline"
            className="gap-2"
          >
            <X className="h-4 w-4" />
            Temizle
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

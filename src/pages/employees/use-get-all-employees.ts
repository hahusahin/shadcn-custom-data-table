import { useQuery } from "@tanstack/react-query";
import { Employee } from "@/lib/mockDataTableApi";

export function useGetAllEmployees() {
  return useQuery({
    queryKey: ["employees", "all"],
    queryFn: async (): Promise<Employee[]> => {
      const response = await fetch("/api/employees/client");
      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }
      return response.json();
    },
      staleTime: 60 * 1000, // 1 minute
    placeholderData: [],
  });
}

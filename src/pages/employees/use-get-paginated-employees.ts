import { useQuery } from "@tanstack/react-query";
import {
  ServerSideParams,
  PaginatedResponse,
} from "../../components/data-table/types";
import { Employee } from "@/lib/mockDataTableApi";

async function fetchEmployeesFromAPI(
  params: ServerSideParams
): Promise<PaginatedResponse<Employee>> {
  const queryParams = new URLSearchParams();

  queryParams.append("currentPage", params.currentPage.toString());
  queryParams.append("pageSize", params.pageSize.toString());

  if (params.sortBy) {
    queryParams.append("sortBy", params.sortBy);
  }

  if (params.sortOrder) {
    queryParams.append("sortOrder", params.sortOrder);
  }

  // Add filters (including _search if present)
  Object.entries(params.filters).forEach(([key, value]) => {
    if (value) {
      queryParams.append(key, value);
    }
  });

  const response = await fetch(
    `/api/employees/server?${queryParams.toString()}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

export interface UseEmployeesParams {
  currentPage: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  filters: Record<string, string>;
}

export function useGetEmployees(params: UseEmployeesParams) {
  return useQuery({
    queryKey: ["employees", params],
    queryFn: () => fetchEmployeesFromAPI(params),
    placeholderData: (previousData) => previousData,
    staleTime: 60 * 1000, // 1 minute
  });
}

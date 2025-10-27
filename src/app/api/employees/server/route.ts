import { NextRequest, NextResponse } from 'next/server';
import { fetchEmployees } from '@/lib/mockDataTableApi';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  // Parse parameters
  const currentPage = parseInt(searchParams.get('currentPage') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');
  const sortBy = searchParams.get('sortBy') || undefined;
  const sortOrder = (searchParams.get('sortOrder') || undefined) as 'asc' | 'desc' | undefined;

  // Extract filters (including _search)
  const filters: Record<string, string> = {};
  const reservedParams = ['currentPage', 'pageSize', 'sortBy', 'sortOrder'];
  
  searchParams.forEach((value, key) => {
    if (!reservedParams.includes(key) && value) {
      filters[key] = value;
    }
  });

  // Fetch data using mock API
  const result = await fetchEmployees({
    currentPage,
    pageSize,
    sortBy,
    sortOrder,
    filters,
  });

  return NextResponse.json(result);
}

import { NextResponse } from 'next/server';
import { fetchEmployees } from '@/lib/mockDataTableApi';

export async function GET() {
  try {
    // Fetch all employees without pagination
    const result = await fetchEmployees({
      currentPage: 1,
      pageSize: 10000, // Large number to get all records
      filters: {},
    });

    // Return just the data array
    return NextResponse.json(result.data);
  } catch (error) {
    console.error('Error fetching all employees:', error);
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
}

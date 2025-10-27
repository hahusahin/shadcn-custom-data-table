// Mock API that simulates server-side operations (pagination, sorting, filtering)

export interface Employee {
  id: string;
  personnelNo: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  teamCount: number;
}

export interface ApiParams {
  currentPage?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, string>;
}

export interface ApiResponse<T> {
  data: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
}

// Mock data based on the Figma design
const MOCK_EMPLOYEES: Employee[] = [
  { id: '1', personnelNo: '123123423', username: 'johndoe1', email: 'johndoe@example.com', firstName: 'John', lastName: 'Doe', role: 'UI/UX Designer', teamCount: 12 },
  { id: '2', personnelNo: '34534535', username: 'TahaOZ', email: 'tahaoz@example.com', firstName: 'Taha', lastName: 'Öz', role: 'Product Designer', teamCount: 5 },
  { id: '3', personnelNo: '90803245', username: 'Esrapak', email: 'esrapak@example.com', firstName: 'Esra', lastName: 'Pak', role: 'Director', teamCount: 1 },
  { id: '4', personnelNo: '45678901', username: 'sarasmith', email: 'sarah@example.com', firstName: 'Sarah', lastName: 'Smith', role: 'Frontend Developer', teamCount: 3 },
  { id: '5', personnelNo: '56789012', username: 'mikebrown', email: 'mike@example.com', firstName: 'Mike', lastName: 'Brown', role: 'Backend Developer', teamCount: 7 },
  { id: '6', personnelNo: '67890123', username: 'emilyjones', email: 'emily@example.com', firstName: 'Emily', lastName: 'Jones', role: 'Product Manager', teamCount: 15 },
  { id: '7', personnelNo: '78901234', username: 'davidlee', email: 'david@example.com', firstName: 'David', lastName: 'Lee', role: 'DevOps Engineer', teamCount: 4 },
  { id: '8', personnelNo: '89012345', username: 'lisawang', email: 'lisa@example.com', firstName: 'Lisa', lastName: 'Wang', role: 'QA Engineer', teamCount: 2 },
  { id: '9', personnelNo: '90123456', username: 'tomgarcia', email: 'tom@example.com', firstName: 'Tom', lastName: 'Garcia', role: 'Scrum Master', teamCount: 8 },
  { id: '10', personnelNo: '01234567', username: 'annakim', email: 'anna@example.com', firstName: 'Anna', lastName: 'Kim', role: 'UI/UX Designer', teamCount: 6 },
  { id: '11', personnelNo: '11234568', username: 'jameschen', email: 'james@example.com', firstName: 'James', lastName: 'Chen', role: 'Frontend Developer', teamCount: 9 },
  { id: '12', personnelNo: '22345679', username: 'marialopez', email: 'maria@example.com', firstName: 'Maria', lastName: 'Lopez', role: 'Backend Developer', teamCount: 11 },
  { id: '13', personnelNo: '33456780', username: 'robertwilson', email: 'robert@example.com', firstName: 'Robert', lastName: 'Wilson', role: 'Tech Lead', teamCount: 18 },
  { id: '14', personnelNo: '44567891', username: 'jennifertaylor', email: 'jennifer@example.com', firstName: 'Jennifer', lastName: 'Taylor', role: 'Product Designer', teamCount: 3 },
  { id: '15', personnelNo: '55678902', username: 'williamanderson', email: 'william@example.com', firstName: 'William', lastName: 'Anderson', role: 'Data Analyst', teamCount: 2 },
  { id: '16', personnelNo: '66789013', username: 'lindamartinez', email: 'linda@example.com', firstName: 'Linda', lastName: 'Martinez', role: 'UX Researcher', teamCount: 5 },
  { id: '17', personnelNo: '77890124', username: 'charlesrodriguez', email: 'charles@example.com', firstName: 'Charles', lastName: 'Rodriguez', role: 'Mobile Developer', teamCount: 7 },
  { id: '18', personnelNo: '88901235', username: 'patricialee', email: 'patricia@example.com', firstName: 'Patricia', lastName: 'Lee', role: 'Director', teamCount: 20 },
  { id: '19', personnelNo: '99012346', username: 'danielwhite', email: 'daniel@example.com', firstName: 'Daniel', lastName: 'White', role: 'Security Engineer', teamCount: 4 },
  { id: '20', personnelNo: '10123457', username: 'barbaraharris', email: 'barbara@example.com', firstName: 'Barbara', lastName: 'Harris', role: 'UI/UX Designer', teamCount: 10 },
  { id: '21', personnelNo: '21234568', username: 'matthewclark', email: 'matthew@example.com', firstName: 'Matthew', lastName: 'Clark', role: 'Full Stack Developer', teamCount: 6 },
  { id: '22', personnelNo: '32345679', username: 'susanlewis', email: 'susan@example.com', firstName: 'Susan', lastName: 'Lewis', role: 'Product Manager', teamCount: 13 },
  { id: '23', personnelNo: '43456780', username: 'josephyoung', email: 'joseph@example.com', firstName: 'Joseph', lastName: 'Young', role: 'DevOps Engineer', teamCount: 5 },
  { id: '24', personnelNo: '54567891', username: 'nancyking', email: 'nancy@example.com', firstName: 'Nancy', lastName: 'King', role: 'QA Engineer', teamCount: 8 },
  { id: '25', personnelNo: '65678902', username: 'christopherwright', email: 'christopher@example.com', firstName: 'Christopher', lastName: 'Wright', role: 'Backend Developer', teamCount: 12 },
];

/**
 * Simulates a server-side API call with delay
 * Supports pagination, sorting, and filtering
 */
export async function fetchEmployees(params: ApiParams): Promise<ApiResponse<Employee>> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  let filteredData = [...MOCK_EMPLOYEES];

  // Apply global search if _search filter is present
  const searchQuery = params.filters?.['_search'];
  if (searchQuery) {
    const searchLower = searchQuery.toLowerCase();
    filteredData = filteredData.filter(item => {
      return (
        item.personnelNo.toLowerCase().includes(searchLower) ||
        item.username.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower) ||
        item.firstName.toLowerCase().includes(searchLower) ||
        item.lastName.toLowerCase().includes(searchLower) ||
        item.role.toLowerCase().includes(searchLower)
      );
    });
  }

  // Apply column-specific filters (exclude _search)
  if (params.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      if (value && key !== '_search') {
        filteredData = filteredData.filter(item => {
          const itemValue = item[key as keyof Employee];
          return String(itemValue).toLowerCase().includes(value.toLowerCase());
        });
      }
    });
  }

  // Apply sorting
  if (params.sortBy && params.sortOrder) {
    filteredData.sort((a, b) => {
      const aValue = a[params.sortBy as keyof Employee];
      const bValue = b[params.sortBy as keyof Employee];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return params.sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();

      if (params.sortOrder === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });
  }

  // Calculate pagination
  const currentPage = params.currentPage || 1;
  const pageSize = params.pageSize || 10;
  const totalCount = filteredData.length;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginatedData = filteredData.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    totalCount,
    currentPage,
    pageSize,
  };
}

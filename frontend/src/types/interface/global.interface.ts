export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  statusCode?: number;
  errors?: unknown;
}

export interface Pagination {
  totalUsers: number;
  page: number;
  totalPages: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface DynamicInputProps {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  error?: boolean;
  helperText?: string;
}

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

export interface DynamicInputProps {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  error?: boolean;
  helperText?: string;
}

import type { UseFormRegisterReturn } from "react-hook-form";

export interface DynamicInputProps {
  label: string;
  type: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  error?: boolean;
  helperText?: string;
}
export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface SignupInputType {
  name: keyof SignupPayload;
  label: string;
  type: string;
  placeholder: string;
}

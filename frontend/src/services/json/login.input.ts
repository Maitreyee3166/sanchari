import type { LoginInputType } from "../../types/interface/login.interface";

export const LoginInputData:LoginInputType[] = [

  {
    name: "email",
    label: "Email address",
    type: "text",
    placeholder: "Enter Your Email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter Password",
  },
];

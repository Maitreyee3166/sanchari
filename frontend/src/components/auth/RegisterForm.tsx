import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "./common/DynamicInput";
// import { SignupInputData } from "../services/json/signup.input";
// import type { SignupPayload } from "../types/interface/signup.interface";
// import { signupSchema } from "../services/validation/signup.validation";

import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import type { SignupPayload } from "../../types/interface/signup.interface";
import { signupSchema } from "../../services/validation/signup.validation";
import {
  registerUserThunk,
  setVerificationEmail,
} from "../../store/slice/auth.slice";
import { SignupInputData } from "../../services/json/signup.input";

const RegisterForm = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError } = useAppSelector((state) => state.auth);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupPayload>({
    resolver: yupResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignupPayload) => {
    // const response = await dispatch(registerUserThunk(data)).unwrap();
    // toast.success("Account created successfully! Please verify your email.");
    // if (registerUserThunk.fulfilled.match(response)) {
    //   dispatch(setVerificationEmail(data.email));
    // }

    const response = await dispatch(registerUserThunk(data)).unwrap();


    console.log("Email in payload set", data.email);
    
    // if (registerUserThunk.fulfilled.match(response)) {
      dispatch(setVerificationEmail(data.email));
    // }

    if (response.success) {
      toast.success(response.message);
    } 
    // else {
    //   toast.error(response.message);
    // }
  };

  if (isError) {
    toast.error(isError);
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
      }}
    >
      {SignupInputData.map((input) => (
        <DynamicInput
          key={input.name}
          label={input.label}
          type={input.type}
          placeholder={input.placeholder}
          error={!!errors[input.name]}
          helperText={errors[input.name]?.message}
          register={register(input.name)}
        />
      ))}
      {/* {isError && (
        <Typography color="error" variant="body2">
          {isError}
        </Typography>
      )} */}
      <Button
        variant="contained"
        type="submit"
        fullWidth
        sx={{
          backgroundColor: "primary.main",
          color: "primary.contrastText",
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
        disabled={isLoading}
      >
        {isLoading ? <CircularProgress /> : "Create Account"}
      </Button>
    </Box>
  );
};

export default RegisterForm;

import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "./common/DynamicInput";

import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import type { LoginPayload } from "../../types/interface/login.interface";
import { loginSchema } from "../../services/validation/login.validation";
import {
  handleAuthModeChange,
  loginUserThunk,
} from "../../store/slice/auth.slice";
import { LoginInputData } from "../../services/json/login.input";

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginPayload) => {
    const response = await dispatch(loginUserThunk(data)).unwrap();
    console.log("Response coming in login form", response);
    if (response.success) {
      toast.success(response.message);
      if (response.user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (response.user.role === "driver") {
        navigate("/driver/dashboard");
      } else {
        navigate("/");
      }
    }
    //  else {
    //   // toast.error(response.message);
    //   toast.error(isError)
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
      {LoginInputData.map((input) => (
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

      <Button
        size="small"
        onClick={() => dispatch(handleAuthModeChange("FORGOT_PASS"))}
        sx={{
          alignSelf: "flex-start",
          color: "primary.main",
          fontWeight: 600,
          p: 0,
          minWidth: "auto",
          "&:hover": {
            backgroundColor: "transparent",
            color: "primary.dark",
          },
        }}
      >
        Forgot Password?
      </Button>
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
        {isLoading ? <CircularProgress /> : "Login"}
      </Button>
    </Box>
  );
};

export default LoginForm;

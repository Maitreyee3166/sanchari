import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "./common/DynamicInput";

import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import type { ResetPasswordPayload } from "../../types/interface/reset-password.interface";
import { resetPasswordSchema } from "../../services/validation/reset-password.validation";
import { resendOtpUserThunk, resetPasswordUserThunk } from "../../store/slice/auth.slice";
import { ResetPasswordInputData } from "../../services/json/reset-password.input";

const ResetPassForm = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError, verifyEmail } = useAppSelector((state) => state.auth);

  const {
    register,
    reset,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordPayload>({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordPayload) => {
    const response = await dispatch(resetPasswordUserThunk(data)).unwrap();
    if (response.success) {
          toast.success(response.message);
        } 
        // else {
        //   // toast.error(response.message);
        //   toast.error(isError)
        // }
  };

  const resendOtp = async () => {

    // const email = getValues("email");
    // if (!email) {
    //   toast.error("Please enter your email address first");
    //   return;
    // }

     const response = await dispatch(resendOtpUserThunk(verifyEmail)).unwrap();

     if(response.success){
      toast.success(response.message)

     }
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
      {ResetPasswordInputData.map((input) => (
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

      {/* <Button
        size="small"
        onClick={() => dispatch(handleAuthModeChange("FORGOT_PASS"))}
        sx={{
          alignSelf: "flex-start",
          color: "primary.main",
          fontWeight: 600,
        }}
      >
        Forgot Password?
      </Button> */}

      <Button
        size="small"
        onClick={resendOtp}
        disabled={isLoading}
        sx={{ alignSelf: "flex-start" }}
      >
        Resend OTP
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
        disabled={isLoading}
        sx={{
          backgroundColor: "primary.main",
          color: "primary.contrastText",
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        {isLoading ? (
          <CircularProgress size={22} color="inherit" />
        ) : (
          "Reset Password"
        )}
      </Button>
    </Box>
  );
};

export default ResetPassForm;

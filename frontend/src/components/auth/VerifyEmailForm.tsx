import { Box, Button, CircularProgress } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import DynamicInput from "./common/DynamicInput";

import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { verifyEmailSchema } from "../../services/validation/verify-email.validation";
import { resendOtpUserThunk, verifyEmailUserThunk } from "../../store/slice/auth.slice";
import { VerifyEmailInputData } from "../../services/json/verify-email.input";


const VerifyEmailForm = () => {
  const dispatch = useAppDispatch();
    const { isLoading, isError, verifyEmail } = useAppSelector((state) => state.auth)
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<{ otp: string }>({
    resolver: yupResolver(verifyEmailSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = async (data: { otp: string }) => {

    const formData = {
      email: verifyEmail,
      otp: data.otp
    }
    const response = await dispatch(verifyEmailUserThunk(formData)).unwrap();

    if (response.success) {
      toast.success(response.message);
      
    } 
    // else {
    //   toast.error(isError);
    // }
      
    // console.log("Verify Email Data:", data);
    // console.log("Verify Email response:", response);
   
  };

  if (isError) {
    toast.error(isError);
  }

  const resentotp = async () => {

    const response = await dispatch(resendOtpUserThunk(verifyEmail));
  //  dispatch(handleAuthModeChange("VERIFY_EMAIL"));
  };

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
      {VerifyEmailInputData.map((input) => (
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

      <Button onClick={resentotp}>resend otp</Button>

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
        {isLoading ? <CircularProgress /> : "Verify Email"}
      </Button>
    </Box>
  );
};

export default VerifyEmailForm;

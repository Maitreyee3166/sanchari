import { Box, Button, CircularProgress } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import DynamicInput from "./common/DynamicInput";

import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import type { ForgotPasswordPayload } from "../../types/interface/forgot-password.interface";
import { forgotPasswordSchema } from "../../services/validation/forgot-password.validation";
import { forgotPassUserThunk, setVerificationEmail } from "../../store/slice/auth.slice";
import { ForgotPasswordInputData } from "../../services/json/forgot-password.input";


const ForgotPassForm = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError } = useAppSelector((state) => state.auth);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordPayload>({
    resolver: yupResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordPayload) => {
    const response = await dispatch(forgotPassUserThunk(data)).unwrap();
    if (response.success) {
          toast.success(response.message);
        } 

         dispatch(setVerificationEmail(data.email));
        // else {
        //   // toast.error(response.message);
        //   toast.error(isError)
        // };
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
      {ForgotPasswordInputData.map((input) => (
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
          "Send OTP"
        )}
      </Button>
    </Box>
  );
};

export default ForgotPassForm;

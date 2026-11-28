import TextField from "@mui/material/TextField";
import type { DynamicInputProps } from "../../../types/interface/dynamicinput.intercace";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { IconButton, InputAdornment } from "@mui/material";
import { togglePasswordVisibility } from "../../../store/slice/auth.slice";
import { Eye, EyeOff } from "lucide-react";

const DynamicInput = ({
  label,
  type,
  placeholder,
  register,
  error,
  helperText,
}: DynamicInputProps) => {
  const dispatch = useAppDispatch();
  const { showPassword } = useAppSelector((state) => state.auth);

  const isPassword = type === "password";

  return (
    <div>
      <TextField
        type={isPassword && showPassword ? "text" : type}
        label={label}
        placeholder={placeholder}
        {...register}
        error={error}
        helperText={helperText}
        fullWidth
        slotProps={{
          input: {
            endAdornment: isPassword && (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => dispatch(togglePasswordVisibility())}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      ></TextField>
    </div>
  );
};

export default DynamicInput;

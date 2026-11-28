
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  CircularProgress,
  FormHelperText,
  IconButton,
  Divider,
} from "@mui/material";

import { X, FileText, Upload, ShieldCheck } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  becomeDriverThunk,
  handleCloseDriverDialog,
  setLicenseImageUrl,
  setVehicleImageUrl,
} from "../../store/slice/auth.slice";

import { driverApplicationInputs } from "../../services/json/driver.input";
import DynamicInput from "./common/DynamicInput";

import type { DriverApplicationPayload } from "../../types/interface/driverInput.interface";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";
import { driverApplicationSchema } from "../../services/validation/driver.validation";

const DriverApplicationDialog = () => {
  const dispatch = useAppDispatch();

  const {
    driverDialog,
    isLoading,
    isError,
    licenseImageUrl,
    vehicleImageUrl,
  } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<DriverApplicationPayload>({
    resolver: yupResolver(driverApplicationSchema),
    defaultValues: {
    licenseNumber: "",
    vehicleType: "bike",
    vehicleNumber: "",
    vehicleModel: "",
  },
  });

  // Handle both image uploads
  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    field: "licenseImage" | "vehicleImage"
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    if (field === "licenseImage") {
      dispatch(setLicenseImageUrl(imageUrl));
    } else {
      dispatch(setVehicleImageUrl(imageUrl));
    }

    setValue(field, file, {
      shouldValidate: true,
      shouldDirty: true,
    });

    // Allow selecting the same file again
    event.target.value = "";
  };

  // const onSubmit = async (data: CategoryPayloadType) => {
  //   console.log("data", data);
  //   const response = await dispatch(CreateCategoryThunk(data)).unwrap();
  //   console.log("Response coming in category form", response);
  //   if (response.success) {
  //     toast.success(response.message);
  //     reset();
  //   } else {
  //     toast.error(response.message);
  //   }
  // };

  
  const onSubmit = async (data: DriverApplicationPayload) => {
    const formData = new FormData();

    formData.append("licenseNumber", data.licenseNumber);
    formData.append("vehicleType", data.vehicleType);
    formData.append("vehicleNumber", data.vehicleNumber);
    formData.append("vehicleModel", data.vehicleModel);

    if (data.licenseImage) {
      formData.append("licenseImage", data.licenseImage);
    }

    if (data.vehicleImage) {
      formData.append("vehicleImage", data.vehicleImage);
    }

    // console.log("Driver application FormData:", formData);

    const response = await dispatch(becomeDriverThunk(data)).unwrap();
    console.log("Response coming in driver application form", response);
    if (response.success) {
      toast.success(response.message);
      reset();
    } else {
      toast.error(response.message);
    }
  };

  const closeDialog = () => {
    dispatch(handleCloseDriverDialog());
    reset();

    // Clear previews through your Redux reducers
    dispatch(setLicenseImageUrl(""));
    dispatch(setVehicleImageUrl(""));
  };

  const imageFields = [
    {
      field: "licenseImage" as const,
      label: "Driving License",
      description: "Upload a clear image of your driving license",
      preview: licenseImageUrl,
    },
    {
      field: "vehicleImage" as const,
      label: "Vehicle Image",
      description: "Upload a clear image of your vehicle",
      preview: vehicleImageUrl,
    },
  ];

  return (
    <Dialog
      open={driverDialog}
      onClose={closeDialog}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            overflow: "hidden",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          },
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2.5,
          bgcolor: "#f8fafc",
        }}
      >
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShieldCheck size={23} color="#059669" />

            <Typography sx={{ fontSize: 20, fontWeight: 800, color: "#0f172a" }}>
              Driver Application
            </Typography>
          </Box>

          <Typography sx={{ fontSize: 14, color: "#64748b", mt: 0.5 }}>
            Complete your details to apply as a Sanchari driver
          </Typography>
        </Box>

        <IconButton onClick={closeDialog} size="small">
          <X size={21} />
        </IconButton>
      </DialogTitle>

      <Divider />

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
          {/* Personal and Vehicle Information */}
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 700,
              color: "#0f172a",
              mb: 2
            }}
          >
            Vehicle Information
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2.5,
            }}
          >
            {driverApplicationInputs
              .filter(
                (input) =>
                  input.name !== "licenseImage" &&
                  input.name !== "vehicleImage"
              )
              .map((input) => (
                <DynamicInput
                  key={input.name}
                  label={input.label}
                  type={input.type}
                  placeholder={input.placeholder}
                  register={register(input.name)}
                  error={!!errors[input.name]}
                  helperText={errors[input.name]?.message}
                />
              ))}
          </Box>

          {/* Document Uploads */}
          {/* <Typography
            sx={{fontSize: 15,
            fontWeight: 700,
            color: "#0f172a",
            mt: 4,
            mb: 0.5}}
          >
            Required Documents
          </Typography>

          <Typography sx={{fontSize: 12, color: "#64748b", mb: 2}}>
            Upload JPG or PNG images. Maximum size: 5MB each.
          </Typography> */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2.5,
            }}
          >
            {imageFields.map((item) => (
              <Box key={item.field}>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#334155",
                    mb: 1
                  }}
                >
                  {item.label}
                </Typography>

                <Box
                  sx={{
                    border: errors[item.field]
                      ? "1px dashed #dc2626"
                      : "1px dashed #cbd5e1",
                    borderRadius: 2.5,
                    minHeight: 205,
                    p: 2,
                    bgcolor: "#f8fafc",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    transition: "0.2s",
                    "&:hover": {
                      borderColor: "#059669",
                      bgcolor: "#f0fdf4",
                    },
                  }}
                >
                  {item.preview ? (
                    <Box
                      component="img"
                      src={item.preview}
                      alt={item.label}
                      sx={{
                        width: "100%",
                        maxWidth: 190,
                        height: 115,
                        objectFit: "contain",
                        borderRadius: 1.5,
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 55,
                        height: 55,
                        borderRadius: 2,
                        bgcolor: "#dcfce7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FileText size={27} color="#059669" />
                    </Box>
                  )}

                  <Typography sx={{ fontSize: 12, color: "#64748b", textAlign: "center" }}>
                    {item.preview ? "Image selected" : item.description}
                  </Typography>

                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    startIcon={<Upload size={15} />}
                    sx={{
                      borderColor: "#059669",
                      color: "#047857",
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2,
                      "&:hover": {
                        bgcolor: "#ecfdf5",
                        borderColor: "#047857",
                      },
                    }}
                  >
                    {item.preview ? "Change Image" : "Upload Image"}

                    <input
                      type="file"
                      hidden
                      accept="image/png,image/jpeg"
                      onChange={(event) =>
                        handleImageChange(event, item.field)
                      }
                    />
                  </Button>
                </Box>

                {errors[item.field] && (
                  <FormHelperText error>
                    {errors[item.field]?.message}
                  </FormHelperText>
                )}
              </Box>
            ))}
          </Box>
        </DialogContent>

        {isError && (
          <Typography color="error" sx={{ px: 3, pb: 1 }}>
            {isError}
          </Typography>
        )}

        <Divider />

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            bgcolor: "#f8fafc",
            gap: 1,
          }}
        >
          <Button
            onClick={closeDialog}
            color="inherit"
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            type="submit"
            disabled={isLoading}
            sx={{
              bgcolor: "#059669",
              px: 3,
              py: 1,
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              "&:hover": {
                bgcolor: "#047857",
              },
            }}
          >
            {isLoading ? (
              <CircularProgress size={21} color="inherit" />
            ) : (
              "Submit Application"
            )}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default DriverApplicationDialog;

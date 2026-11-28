
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPassForm from "./ForgotPassForm";
import ResetPassForm from "./ResetPassForm";
import VerifyEmailForm from "./VerifyEmailForm";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  handleAuthModeChange,
  handleCloseAuthDialog,
} from "../../store/slice/auth.slice";

const AuthDialog = () => {
  const dispatch = useAppDispatch();

  const { authDialog, authMode } = useAppSelector((state) => state.auth);

  const titles: Record<string, string> = {
    LOGIN: "Welcome Back!",
    SIGNUP: "Create Account",
    FORGOT_PASS: "Forgot Password?",
    RESET_PASS: "Reset Password",
    VERIFY_EMAIL: "Verify Your Email",
  };

  const subtitles: Record<string, string> = {
    LOGIN: "Sign in and find people travelling your way.",
    SIGNUP: "Create your account and make every journey count.",
    FORGOT_PASS: "Enter your registered email to reset your password.",
    RESET_PASS: "Create a new password for your account.",
    VERIFY_EMAIL: "Verify your email to get started with Sanchari.",
  };

  const renderAuthForm = () => {
    switch (authMode) {
      case "LOGIN":
        return <LoginForm />;

      case "SIGNUP":
        return <RegisterForm />;

      case "FORGOT_PASS":
        return <ForgotPassForm />;

      case "RESET_PASS":
        return <ResetPassForm />;

      case "VERIFY_EMAIL":
        return <VerifyEmailForm />;

      default:
        return <LoginForm />;
    }
  };

  const showAuthTabs = ["LOGIN", "SIGNUP"].includes(authMode);

  return (
    <Dialog
      open={authDialog}
      onClose={() => dispatch(handleCloseAuthDialog())}
      fullWidth
      maxWidth="lg"
      slotProps={{
        paper: {
          sx: {
            width: "100%",
            maxWidth: "500px",
            height: { xs: "auto", md: "620px" },
            maxHeight: "92vh",
            borderRadius: { xs: 2, sm: 4 },
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
            boxShadow: "0 25px 80px rgba(15, 23, 42, 1)",
            m: { xs: 1, sm: 3 },
          },
        },
      }}
    >
      <DialogContent
        sx={{
          p: 0,
          display: "flex",
          height: "100%",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {/* LEFT SIDE - ILLUSTRATION */}

        {/* <Box
          sx={{
            width: "45%",
            flexShrink: 0,
            display: { xs: "none", md: "block" },
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#D1FAE5",
          }}
        >
          <Box
            component="img"
            src={authIllustration}
            alt="Sanchari travel illustration"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </Box> */}

        {/* RIGHT SIDE - AUTHENTICATION */}

        <Box
          sx={{
            width: { xs: "100%", md: "45%" },
            minWidth: 0,
            flex: 1,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#FFFFFF",
            px: { xs: 2.5, sm: 4, md: 4.5 },
            py: { xs: 3, sm: 4 },
            overflowY: "auto",

            // Hide scrollbar
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {/* CLOSE BUTTON */}

          <IconButton
            onClick={() => dispatch(handleCloseAuthDialog())}
            sx={{
              position: "absolute",
              top: 14,
              right: 14,
              zIndex: 2,
              color: "#475569",
              backgroundColor: "#F1F5F9",
              width: 36,
              height: 36,
              "&:hover": {
                backgroundColor: "#E2E8F0",
                color: "#059669",
              },
            }}
          >
            <CloseRoundedIcon />
          </IconButton>

          {/* BRAND */}

          <Box
            sx={{
              mb: 2.5,
              mt: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            {/* Logo and Brand Name */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.2,
                
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 1,
                  background: "linear-gradient(135deg, #059669, #134E4A)",
                  fontSize: 22,
                  fontWeight: 900,
                  color: "#FFFFFF",
                 
                  boxShadow: "0 4px 12px rgba(5,150,105,0.2)",
                }}
              >
                S
              </Box>

              <Typography
                sx={{
                  fontSize: 25,
                  fontWeight: 900,
                  letterSpacing: "-0.8px",
                  color: "#102A36",
                }}
              >
                Sanchari
              </Typography>
            </Box>

            {/* Tagline */}
            <Typography
              variant="caption"
              sx={{
                mt: 1,
                color: "#94A3B8",
                fontWeight: 600,
                letterSpacing: "0.8px",
                
              }}
            >
              TRAVEL TOGETHER • GO FURTHER
            </Typography>
          </Box>

          {/* LOGIN / SIGNUP TABS */}

          {showAuthTabs && (
            <Box
              sx={{
                display: "flex",
                p: 0.5,
                border: "1px solid #DCE4EA",
                borderRadius: "50px",
                mb: 3,
                backgroundColor: "#F8FAFC",
              }}
            >
              {[
                { label: "Login", value: "LOGIN" },
                { label: "Sign Up", value: "SIGNUP" },
              ].map((tab) => (
                <Button
                  key={tab.value}
                  fullWidth
                  onClick={() =>
                    dispatch(handleAuthModeChange(tab.value as any))
                  }
                  sx={{
                    py: 1.1,
                    borderRadius: "50px",
                    fontSize: 14,
                    fontWeight: 700,
                    textTransform: "none",
                    color: authMode === tab.value ? "#FFFFFF" : "#0F2937",
                    background:
                      authMode === tab.value
                        ? "linear-gradient(135deg, #10B981, #059669)"
                        : "transparent",
                    boxShadow:
                      authMode === tab.value
                        ? "0 4px 12px rgba(5,150,105,0.18)"
                        : "none",
                    "&:hover": {
                      background:
                        authMode === tab.value ? "#059669" : "#ECFDF5",
                    },
                  }}
                >
                  {tab.label}
                </Button>
              ))}
            </Box>
          )}

          {/* HEADING */}

          <Box
            sx={{
              mb: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#102A36",
                fontSize: { xs: 26, sm: 30 },
                letterSpacing: "-1px",
              }}
            >
              {titles[authMode] || "Welcome to Sanchari"}
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: "#64748B",
                fontSize: 14,
                lineHeight: 1.7,
              }}
            >
              {subtitles[authMode] || ""}
            </Typography>
          </Box>

          {/* FORM */}

          <Box
            sx={{
              width: "100%",
              "& .MuiTextField-root": {
                mb: 2,
              },
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "#FFFFFF",
                "& fieldset": {
                  borderColor: "#D7E0E8",
                },
                "&:hover fieldset": {
                  borderColor: "#059669",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#059669",
                  borderWidth: 1.5,
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#059669",
              },
            }}
          >
            {renderAuthForm()}
          </Box>

          {/* FOOTER */}

          <Box
            sx={{
              mt: "auto",
              pt: 2.5,
              pb: 0.5,
              borderTop: "1px solid #E2E8F0",
              textAlign: "center",
            }}
          >
            {authMode === "LOGIN" ? (
              <Typography variant="body2" color="#64748B">
                Don't have an account?
                <Button
                  size="small"
                  onClick={() => dispatch(handleAuthModeChange("SIGNUP"))}
                  sx={{
                    color: "#059669",
                    fontWeight: 800,
                    ml: 0.5,
                    textTransform: "none",
                  }}
                >
                  Register
                </Button>
              </Typography>
            ) : authMode === "SIGNUP" ? (
              <Typography variant="body2" color="#64748B">
                Already have an account?
                <Button
                  size="small"
                  onClick={() => dispatch(handleAuthModeChange("LOGIN"))}
                  sx={{
                    color: "#059669",
                    fontWeight: 800,
                    ml: 0.5,
                    textTransform: "none",
                  }}
                >
                  Login
                </Button>
              </Typography>
            ) : (
              <Button
                size="small"
                onClick={() => dispatch(handleAuthModeChange("LOGIN"))}
                sx={{
                  color: "#059669",
                  fontWeight: 800,
                  textTransform: "none",
                }}
              >
                Back to Login
              </Button>
            )}

            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 1.5,
                color: "#94A3B8",
              }}
            >
              Your journey starts before the ride.
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;

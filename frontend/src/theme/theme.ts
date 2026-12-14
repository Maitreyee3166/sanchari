
// import { createTheme } from "@mui/material/styles";

// const theme = createTheme({
//   palette: {
//     mode: "light",

//     primary: {
//       main: "#059669",
//       light: "#34D399",
//       dark: "#064E3B",
//       contrastText: "#FFFFFF",
//     },

//     secondary: {
//       main: "#0F766E",
//       light: "#5EEAD4",
//       dark: "#134E4A",
//       contrastText: "#FFFFFF",
//     },

//     background: {
//       default: "#F8FAFC",
//       paper: "#FFFFFF",
//     },

//     text: {
//       primary: "#0F172A",
//       secondary: "#64748B",
//     },

//     divider: "#E2E8F0",

//     error: {
//       main: "#DC2626",
//     },

//     success: {
//       main: "#16A34A",
//     },

//     warning: {
//       main: "#F59E0B",
//     },
//   },

//   typography: {
//     fontFamily: [
//       "Inter",
//       "Roboto",
//       "Arial",
//       "sans-serif",
//     ].join(","),

//     h1: {
//       fontWeight: 800,
//       letterSpacing: "-1.5px",
//     },

//     h2: {
//       fontWeight: 800,
//       letterSpacing: "-1px",
//     },

//     h3: {
//       fontWeight: 700,
//     },

//     h4: {
//       fontWeight: 700,
//     },

//     h5: {
//       fontWeight: 700,
//     },

//     h6: {
//       fontWeight: 700,
//     },

//     button: {
//       fontWeight: 700,
//       textTransform: "none",
//     },

//     body1: {
//       fontSize: "0.95rem",
//       lineHeight: 1.7,
//     },

//     body2: {
//       fontSize: "0.875rem",
//       lineHeight: 1.6,
//     },
//   },

//   shape: {
//     borderRadius: 12,
//   },

//   components: {
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           borderRadius: 10,
//           padding: "10px 22px",
//           fontWeight: 700,
//           boxShadow: "none",
//           transition: "all 0.25s ease",

//           "&:hover": {
//             boxShadow: "0 6px 18px rgba(5, 150, 105, 0.18)",
//           },
//         },

//         // containedPrimary: {
//         //   "&:hover": {
//         //     backgroundColor: "#047857",
//         //   },
//         // },

//         // outlinedPrimary: {
//         //   borderWidth: "1.5px",
//         // },
//       },
//     },

//     MuiTextField: {
//       defaultProps: {
//         fullWidth: true,
//         size: "medium",
//       },
//     },

//     MuiOutlinedInput: {
//       styleOverrides: {
//         root: {
//           borderRadius: 10,
//           backgroundColor: "#FFFFFF",

//           "& .MuiOutlinedInput-notchedOutline": {
//             borderColor: "#E2E8F0",
//           },

//           "&:hover .MuiOutlinedInput-notchedOutline": {
//             borderColor: "#059669",
//           },

//           "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
//             borderColor: "#059669",
//             borderWidth: 2,
//           },
//         },
//       },
//     },

//     MuiPaper: {
//       styleOverrides: {
//         root: {
//           backgroundImage: "none",
//         },
//       },
//     },

//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: 16,
//           border: "1px solid #E2E8F0",
//           boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
//         },
//       },
//     },

//     MuiDialog: {
//       styleOverrides: {
//         paper: {
//           borderRadius: 18,
//         },
//       },
//     },

//     MuiAppBar: {
//       styleOverrides: {
//         root: {
//           backgroundColor: "#FFFFFF",
//           color: "#0F172A",
//           boxShadow: "0 2px 12px rgba(15, 23, 42, 0.05)",
//         },
//       },
//     },
//   },
// });

// export default theme;


import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#087F6E",
      light: "#E5F5F1",
      dark: "#065F52",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#64748B",
    },

    background: {
      default: "#F7FAF9",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#102D2A",
      secondary: "#84938F",
    },

    success: {
      main: "#16A34A",
    },

    warning: {
      main: "#F59E0B",
    },

    error: {
      main: "#DC2626",
    },

    divider: "#E5ECEA",
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',

    h4: {
      fontWeight: 800,
      fontSize: "1.5rem",
    },

    h5: {
      fontWeight: 800,
      fontSize: "1.25rem",
    },

    h6: {
      fontWeight: 700,
      fontSize: "1.0625rem",
    },

    body1: {
      fontSize: "0.875rem",
    },

    body2: {
      fontSize: "0.75rem",
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #E5ECEA",
          boxShadow: "none",
          borderRadius: 14,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default theme;
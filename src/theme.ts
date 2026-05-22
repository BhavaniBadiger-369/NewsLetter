import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#071C35",
      paper: "#0b2546",
    },
    primary: {
      main: "#D4AF37",
      contrastText: "#000",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#D0D5DD",
    },
  },
  typography: {
    fontFamily: ["Inter", "Roboto", "Helvetica", "Arial", "sans-serif"].join(","),
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.5px",
    },
    h3: {
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
        },
      },
    },
  },
});

export default theme;

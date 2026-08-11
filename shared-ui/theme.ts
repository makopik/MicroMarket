import { createTheme } from "@mui/material/styles";

export const photoTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#111111",
    },
    background: {
      default: "#f8f9fa",
      paper: "#ffffff",
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.04)",
        },
      },
    },
  },
});

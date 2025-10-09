import { ToastContainer } from "react-toastify";
import "./App.css";
import TaskRoutes from "./routes/TaskRoutes";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense } from "react";
import {
  Box,
  createTheme,
  CssBaseline,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SpinningLogo from "./components/common/SpinningLogo";

const theme = createTheme({
  components: {
    MuiCardMedia: {
      styleOverrides: {
        root: {
          "@keyframes spin": {
            from: { transform: "rotate(0deg)" },
            to: { transform: "rotate(360deg)" },
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
        <BrowserRouter>
          <Suspense
            fallback={
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                }}
              >
                <SpinningLogo />
              </Box>
            }
          >
            <Routes>
              <Route path="/*" element={<TaskRoutes />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <ToastContainer position="bottom-right" />
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;

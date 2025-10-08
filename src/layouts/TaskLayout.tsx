import { Outlet } from "react-router-dom";
import { AppBar, Typography, Box, Container, Link } from "@mui/material";
import useTaskLayout from "./hooks/useTaskLayout";
const imageUrl = "/circle3.png";

export const TaskLayout = () => {
  const { navToHome } = useTaskLayout();
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", pt: 6 }}>
      <AppBar position="fixed" color="primary" elevation={1} sx={{ py: 2 }}>
        <Container maxWidth="lg">
          <Link
            onClick={navToHome}
            color="inherit"
            underline="none"
            sx={{
              cursor: "pointer",
              ":hover": { color: "white" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={imageUrl}
              alt="Logo"
              style={{ width: 30, height: 30, marginRight: 8 }}
            />
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Atomic Task Manager
            </Typography>
          </Link>
        </Container>
      </AppBar>
      <Outlet />
    </Box>
  );
};

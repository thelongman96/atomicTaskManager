import { Box, Typography } from "@mui/material";
import SpinningLogo from "@/components/common/SpinningLogo";
// Reusable Loading Spinner Component

const LoadingSpinner = ({ message }: { message: string }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        flexDirection: "column",
        mt: 10,
      }}
    >
      <Typography
        variant="body1"
        color="text.secondary"
        fontSize={18}
        fontWeight={800}
      >
        {message}
      </Typography>
      <SpinningLogo />
    </Box>
  );
};

export default LoadingSpinner;

import { CardMedia } from "@mui/material";
const imageUrl = "/circle3.png";
// Spinning Logo Component

const SpinningLogo = () => {
  return (
    <CardMedia
      component="img"
      image={imageUrl}
      alt="Spinning Logo"
      sx={{
        width: 100,
        height: 100,
        animation: "spin 2s linear infinite",
      }}
    />
  );
};

export default SpinningLogo;

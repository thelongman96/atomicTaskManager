import { CardMedia } from "@mui/material";
const imageUrl = "/circle3.png";

const SpinningLogo = () => {
  return (
    <CardMedia
      component="img"
      image={imageUrl}
      alt="Spinning image"
      sx={{
        width: 100, // Example size
        height: 100, // Example size
        animation: "spin 2s linear infinite", // Name, duration, timing function, and loop
      }}
    />
  );
};

export default SpinningLogo;

import { Box, Button } from "@mui/material";

const CustomButton = ({
  buttonText,
  onClickFunc,
  disabled = false,
  isLoading = false,
  type = "button",
  variant = "outlined",
  sx,
  ariaLabel,
}: {
  buttonText: string;
  onClickFunc?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  variant?: "text" | "outlined" | "contained";
  sx?: object;
  ariaLabel?: string;
}) => {
  return (
    <Box>
      <Button
        type={type}
        variant={variant}
        onClick={onClickFunc}
        loading={isLoading}
        disabled={disabled}
        data-testid={`${buttonText}_btn`}
        sx={sx}
        aria-label={`${ariaLabel ?? buttonText} button`}
        data-cy={`${buttonText}_btn`}
      >
        {buttonText}
      </Button>
    </Box>
  );
};

export default CustomButton;

import { Box, Button } from "@mui/material";
// Reusable Button Component

const CustomButton = ({
  buttonText,
  onClickFunc,
  disabled = false,
  isLoading = false,
  type = "button",
  variant = "outlined",
  sx,
  ariaLabel,
  testId,
  startIcon,
  color,
}: {
  buttonText: string;
  onClickFunc?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  variant?: "text" | "outlined" | "contained";
  sx?: object;
  ariaLabel?: string;
  testId?: string;
  startIcon?: React.ReactNode;
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
}) => {
  return (
    <Box>
      <Button
        type={type}
        variant={variant}
        onClick={onClickFunc}
        loading={isLoading}
        disabled={disabled}
        data-testid={testId}
        data-cy={`${testId}_btn`}
        sx={sx}
        aria-label={ariaLabel ? ariaLabel : buttonText}
        startIcon={startIcon}
        color={color}
      >
        {buttonText}
      </Button>
    </Box>
  );
};

export default CustomButton;

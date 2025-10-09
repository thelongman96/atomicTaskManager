import { Switch, Box } from "@mui/material";
// Reusable Switch Component

const CustomSwitch = ({
  value,
  onClickFunc,
  label,
  disabled = false,
}: {
  value: boolean;
  onClickFunc?: () => void;
  disabled?: boolean;
  label: string;
}) => {
  return (
    <Box display="flex" alignItems="center">
      <Switch
        checked={value}
        onChange={onClickFunc}
        slotProps={{ input: { "aria-label": "controlled" } }}
        aria-label={`custom-switch-${label}`}
        disabled={disabled}
        aria-checked={value}
      />
      <span>{label}</span>
    </Box>
  );
};

export default CustomSwitch;

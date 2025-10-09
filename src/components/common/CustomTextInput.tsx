import { TextField, Box } from "@mui/material";
// Reusable Text Input Component

const CustomTextInput = ({
  value,
  fieldId,
  fieldLabel,
  fieldType,
  fieldPlaceholder,
  errors,
  onChange,
  fullWidth = false,
  sx,
  multiline = false,
  minRows = 1,
}: {
  value?: string | null;
  fieldId: string;
  fieldLabel?: string;
  fieldType?: string;
  fieldAutoComplete?: string;
  fieldPlaceholder?: string;
  errors?: Array<string>;
  onChange?: (value: string) => void;
  fullWidth?: boolean;
  sx?: object;
  multiline?: boolean;
  minRows?: number;
}) => {
  const errorsArray = errors ?? [];

  return (
    <Box>
      <TextField
        fullWidth={fullWidth}
        value={value}
        id={fieldId}
        name={fieldId}
        variant="outlined"
        label={fieldLabel}
        {...(fieldType && { type: fieldType })}
        placeholder={fieldPlaceholder}
        error={errorsArray.length > 0}
        onChange={(e) => {
          if (onChange) {
            onChange(e.target.value);
          }
        }}
        sx={sx}
        helperText={errorsArray.length > 0 ? errorsArray[0] : ""}
        multiline={multiline}
        minRows={minRows}
        data-testid={`${fieldId}_input`}
        aria-label={fieldLabel ? `${fieldLabel} input` : `${fieldId} input`}
        data-cy={`${fieldId}_input`}
      />
    </Box>
  );
};

export default CustomTextInput;

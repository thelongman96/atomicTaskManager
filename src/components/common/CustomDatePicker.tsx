import { Box, Typography } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
//Reusable Date Picker Component

const CustomDatePicker = ({
  value,
  label,
  onChangeFunc,
  errors,
}: {
  value: Date | string | undefined;
  label: string;
  errors?: Array<string>;
  onChangeFunc: (value: dayjs.Dayjs | null) => void;
}) => {
  const errorsArray = errors ?? [];

  return (
    <Box sx={{ mb: 2 }}>
      <DatePicker
        label={label}
        value={value ? dayjs(value) : null}
        onChange={(val) => onChangeFunc(val ?? null)}
        format="DD-MM-YYYY"
      />
      {errorsArray.length > 0 &&
        errorsArray.map((error, index) => (
          <Typography
            key={index}
            variant="h6"
            color="red"
            margin="3px 14px 0 14px"
            fontSize="0.75rem"
          >
            {error}
          </Typography>
        ))}
    </Box>
  );
};

export default CustomDatePicker;

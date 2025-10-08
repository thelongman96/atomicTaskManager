import { Box } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

const CustomTextInput = ({
  value,
  label,
  onChangeFunc,
  errors,
}: {
  value: string | null;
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
          <p
            key={index}
            style={{
              color: "red",
              margin: "3px 14px 0 14px",
              fontSize: "0.75rem",
            }}
          >
            {error}
          </p>
        ))}
    </Box>
  );
};

export default CustomTextInput;

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

export const PFDatePicker = ({ ...props }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        slotProps={{
          textField: {
            size: "small",
            InputProps: {
              sx: {
                height: 35,
                fontSize: 12,
                fontWeight: 400,
              },
            },
            inputProps: {
              style: {
                fontSize: 12,
                fontWeight: 400,
                height: 35,
                padding: "10px 12px",
              },
            },
          },
          openPickerIcon: {
            sx: {
              fontSize: 16,
              p: 0, // shorthand for padding
            },
          },
        }}
        {...props}
      />
    </LocalizationProvider>
  );
};

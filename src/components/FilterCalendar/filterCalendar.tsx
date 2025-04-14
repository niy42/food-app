/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC } from "react";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

export interface FilterCalendarProps {
  defaultValue?: string;
  handleCalendarChange?: (value: any) => void;
}

const FilterCalendar: FC<FilterCalendarProps> = ({
  defaultValue,
  handleCalendarChange,
}) => {
  const [value, setValue] = React.useState(dayjs(defaultValue));
  const onChange = (value: any) => {
    setValue(value);
    handleCalendarChange?.(value);
  };
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar value={value} onChange={onChange} />
    </LocalizationProvider>
  );
};

export default FilterCalendar;

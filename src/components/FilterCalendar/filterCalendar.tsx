/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC } from "react";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

export interface FilterCalendarProps {
  startDate?: string;
  endDate?: string;
  onChangeStartDate?: (value: any) => void;
  onChangeEndDate?: (value: any) => void;
}

const FilterCalendar: FC<FilterCalendarProps> = ({
  startDate,
  endDate,
  onChangeStartDate,
  onChangeEndDate,
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="flex gap-4">
        <DateCalendar value={dayjs(startDate)} onChange={onChangeStartDate} />
        <DateCalendar value={dayjs(endDate)} onChange={onChangeEndDate} />
      </div>
    </LocalizationProvider>
  );
};

export default FilterCalendar;

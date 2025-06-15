/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useState } from "react";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { Box, Typography } from "@mui/material";
import { PFButton } from "../PFButton";

export interface FilterCalendarProps {
  endDateRequired?: boolean;
  calendarBodyClassName?: string;
  calendarClassName?: string;
  startDate?: string;
  endDate?: string;
  onClose?: () => void;
  onConfirm?: (event: { startDate: string; endDate: string }) => void;
}

const FilterCalendar: FC<FilterCalendarProps> = ({
  startDate = null,
  endDate = null,
  onConfirm,
  ...props
}) => {
  const { calendarClassName, endDateRequired, onClose } = props;
  const [date, setDate] = useState<{ startDate: string; endDate: string }>({
    startDate: startDate || "",
    endDate: endDate || "",
  });

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="flex gap-4 relative">
        <div className="border border-[#D0D5DD] rounded-md p-2 ">
          <DateCalendar
            value={date?.startDate ? dayjs(date.startDate) : null}
            onChange={(event) =>
              setDate({ ...date, startDate: event?.toISOString() || "" })
            }
            className={`${calendarClassName}`}
          />
        </div>
        {endDateRequired && (
          <div className="border border-[#D0D5DD] rounded-md p-2">
            <DateCalendar
              value={date?.endDate ? dayjs(date.endDate) : null}
              onChange={(event) =>
                setDate({ ...date, endDate: event?.toISOString() || "" })
              }
            />
          </div>
        )}
      </div>

      {(date?.startDate || date?.endDate) && (
        <Box className="border border-[#D0D5DD] rounded-md p-2 mt-4 h-20 flex items-center justify-between">
          <Box className="flex items-center gap-2">
            <Typography>Selected:</Typography>
            {date?.startDate && (
              <Typography>{dayjs(date?.startDate).format("MMM D")}</Typography>
            )}
            {date?.endDate && (
              <Typography>{`- ${dayjs(date?.endDate).format(
                "MMM D"
              )}`}</Typography>
            )}
          </Box>
          <PFButton
            onClick={() => {
              onConfirm?.(date);
              onClose?.();
            }}
          >
            Confirm
          </PFButton>
        </Box>
      )}
    </LocalizationProvider>
  );
};

export default FilterCalendar;

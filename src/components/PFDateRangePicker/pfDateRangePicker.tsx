"use client";

/* eslint-disable max-lines */
import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";

import { Backdrop, Box, Typography } from "@mui/material";

import classNames from "classnames";

import CalendarRangeStartIcon from "../../assets/calendarRangeStart.svg";
import CalendarRangeStopIcon from "../../assets/calendarRangeStop.svg";
import { convertToDate, formatDate } from "../../utils/helpers";

import "react-calendar/dist/Calendar.css";

export interface PFDateRangeProps {
  start: Date;
  end: Date;
}

interface PFDateRangePickerProps {
  label?: string;
  placeholder?: string;
  iconColor?: string;
  className?: string;
  labelClassNames?: string;
  calendarClassName?: string;
  calendarHeaderClassName?: string;
  calendarHeaderTextClassName?: string;
  calendarFooterClassName?: string;
  leftButtonClassNames?: string;
  rightButtonClassNames?: string;
  inputClassNames?: string;
  value?: { start: string; end: string };
  onSelect?: (data: PFDateRangeProps) => void;
}

export const PFDateRangePicker: React.FC<PFDateRangePickerProps> = ({
  label = "",
  placeholder = "DD-MM-YYYY",
  iconColor,
  className,
  labelClassNames,
  calendarClassName,
  calendarHeaderClassName,
  calendarHeaderTextClassName,
  calendarFooterClassName,
  leftButtonClassNames,
  rightButtonClassNames,
  inputClassNames,
  onSelect,
  value,
}) => {
  const [date, setDate] = useState<PFDateRangeProps>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    if (value && !date) {
      const start = convertToDate(value?.start);
      const end = convertToDate(value?.end);
      if (start && end) setDate({ start, end });
    }
  }, [value, date, setDate]);

  const toggleCalendar = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  const disableEndDates = ({ date: selectedDate }: { date: Date }) => {
    if (date?.start) {
      return selectedDate < date?.start;
    }

    return false;
  };

  const handleClickInside = (event: React.MouseEvent) => {
    event.stopPropagation();
  };
  console.log(CalendarRangeStopIcon);
  const handleSelectDate = (value: Date, type: string) => {
    const prevDate = date ? date : {};
    const newDate = { ...prevDate, [type]: value };
    setDate(newDate as PFDateRangeProps);
    onSelect?.(newDate as PFDateRangeProps);
  };

  return (
    <Box>
      {label && (
        <Typography className={classNames(`mb-1 text-dark`, labelClassNames)}>
          {label}
        </Typography>
      )}
      <Box className="relative flex">
        <Box className="flex items-center">
          <button
            type="button"
            title="Calender"
            onClick={toggleCalendar}
            className={classNames(
              `text-white rounded-l-full flex items-center justify-center w-[52px] h-11 bg-primary-light`,
              className,
              leftButtonClassNames
            )}
          >
            <CalendarRangeStartIcon
              className={classNames(`currentColor`, iconColor)}
            />
          </button>
          <input
            type="text"
            placeholder={placeholder}
            value={formatDate(date?.start)}
            className={classNames(
              `mr-1 px-3 w-[120px] h-11 focus:outline-none focus:ring-2`,
              className,
              inputClassNames
            )}
          />
        </Box>
        <Box className="flex items-center">
          <input
            type="text"
            placeholder={placeholder}
            value={formatDate(date?.end)}
            className={classNames(
              `ml-1 px-3 w-[120px] h-11 focus:outline-none focus:ring-2`,
              className,
              inputClassNames
            )}
          />
          <button
            type="button"
            title="Calender"
            onClick={toggleCalendar}
            className={classNames(
              `text-white rounded-r-full flex items-center justify-center w-[52px] h-11 bg-primary-light`,
              className,
              rightButtonClassNames
            )}
          >
            <CalendarRangeStopIcon
              className={classNames(`currentColor`, iconColor)}
            />
          </button>
        </Box>
      </Box>
      <Backdrop
        open={isCalendarOpen}
        className="z-[9999]"
        onClick={() => setIsCalendarOpen(false)}
      >
        <Box
          className="flex justify-start space-x-2 z-[9999]"
          onClick={handleClickInside}
        >
          <Box
            className={classNames(
              `relative z-10  mt-2 shadow-lg !w-80`,
              calendarClassName
            )}
          >
            <Box
              className={classNames(
                `py-4 px-8 w-full bg-primary`,
                calendarHeaderClassName
              )}
            >
              <Typography className="text-lg text-white opacity-70">
                {date?.start ? date?.start.getFullYear() : "Start Year"}
              </Typography>
              <Typography
                className={classNames(
                  `!text-3xl !font-medium text-white`,
                  calendarHeaderTextClassName
                )}
              >
                {date?.start instanceof Date
                  ? date?.start.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "Start Date"}
              </Typography>
            </Box>
            <Calendar
              onChange={(date) => handleSelectDate(date as Date, "start")}
              value={date?.start}
            />
            <Box className="w-full bg-white pt-8 pb-4 ">
              <Box className="flex justify-start">
                <Typography
                  className={classNames(
                    `!mx-4 !cursor-pointer text-primary`,
                    calendarFooterClassName
                  )}
                  onClick={() => {
                    setDate(undefined);
                  }}
                >
                  Clear
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box
            className={classNames(
              `relative z-10  mt-2 shadow-lg !w-80`,
              calendarClassName
            )}
          >
            <Box
              className={classNames(
                `py-4 px-8 w-full bg-primary`,
                calendarHeaderClassName
              )}
            >
              <Typography className="text-lg text-white opacity-70">
                {date?.end ? date?.end.getFullYear() : "End Year"}
              </Typography>
              <Typography
                className={classNames(
                  `!text-3xl !font-medium text-white`,
                  calendarHeaderTextClassName
                )}
              >
                {date?.end instanceof Date
                  ? date?.end.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "End Date"}
              </Typography>
            </Box>
            <Calendar
              onChange={(date) => handleSelectDate(date as Date, "end")}
              value={date?.end}
              tileDisabled={disableEndDates}
            />
            <Box className="w-full bg-white pt-8 pb-4">
              <Box className="!flex !justify-end">
                <Box className="!flex !justify-between">
                  <Typography
                    className={classNames(
                      `!mx-4 !cursor-pointer text-primary`,
                      calendarFooterClassName
                    )}
                    onClick={() => {
                      setDate(undefined);
                      setIsCalendarOpen(false);
                    }}
                  >
                    Cancel
                  </Typography>
                  <Typography
                    className={classNames(
                      `!mx-4 !cursor-pointer text-primary`,
                      calendarFooterClassName
                    )}
                    onClick={() => setIsCalendarOpen(false)}
                  >
                    Ok
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Backdrop>
    </Box>
  );
};

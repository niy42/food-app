"use client";

import React, { useState } from "react";
import { PFModal } from "@/components/PFModal";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { PFTextField } from "../PFTextField/pfTextField";
import FilterCalendar from "../FilterCalendar/filterCalendar";
import dayjs from "dayjs";
import { PFDropdown } from "../PFDropdown";
import { TIME_PERIODS } from "@/constants";
import { PFButton } from "../PFButton";

const DeliveryDateModal = ({
  isOpen,
  onClose,
  onScheduleDelivery,
}: {
  isOpen: boolean;
  onClose: () => void;
  onScheduleDelivery?: (event: {
    date: string;
    deliveryWindow: string;
  }) => void;
}) => {
  const [isDateOpen, setIsDateOpen] = useState(false);
  const onDateClose = () => setIsDateOpen(false);
  const handleDateClick = () => setIsDateOpen(true);
  const [selectedWindow, setSelectedWindow] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <PFModal isOpen={isOpen} onClose={onClose} width="500px" radius="8px">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 1,
          borderRadius: "8px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "left",
            alignItems: "left",
            fontSize: "16px",
            fontWeight: "bold",
            marginBottom: "0.5rem",
          }}
        >
          Select Delivery Date
        </Box>
        <Box className="flex items-center gap-2 sm:flex-col sm:gap-y-9 sm:justify-start sm:items-start">
          <Box className="flex-1 w-full">
            <PFTextField
              label="Select Date"
              placeholder="Choose a Date"
              labelOnTop={true}
              readOnly={true}
              value={selectedDate}
              fullWidth
              sx={{
                "& .MuiInputBase-root": { width: "100%" },
                "@media (max-width: 600px)": {
                  "& .MuiInputBase-root": { width: "100%" },
                },
              }}
              endIcon={
                <CalendarTodayIcon
                  onClick={handleDateClick}
                  className="h-4 w-4 cursor-pointer"
                />
              }
            />
          </Box>
          <Box className="flex-1 w-full">
            <PFDropdown
              isForm
              options={TIME_PERIODS}
              textFieldProps={{
                label: "Select Delivery Window",
                labelOnTop: true,
                value: selectedWindow,
              }}
              dialogWidth={250}
              itemClassName="!py-1"
              value={selectedWindow}
              onSelect={(event) => {
                setSelectedWindow(event);
              }}
              itemTextClassName="text-sm"
            />
          </Box>
          <IconButton size="small">
            <CloseIcon className="h-5 w-5" onClick={onClose} />
          </IconButton>
        </Box>
        <PFButton
          className="bg-orange text-center w-full py-2 rounded-full text-white"
          onClick={() => {
            onScheduleDelivery?.({
              date: selectedDate,
              deliveryWindow: selectedWindow,
            });
            onClose?.();
          }}
        >
          Submit
        </PFButton>
        <PFModal
          isOpen={isDateOpen}
          onClose={onDateClose}
          modalStyle={{
            borderRadius: "40px",
          }}
          className="rounded-md"
        >
          <FilterCalendar
            onConfirm={({ startDate }) => {
              const formatted = dayjs(startDate).format("MMMM D, YYYY");
              setSelectedDate(formatted);
              onDateClose();
            }}
            calendarClassName="h-fit w-max"
            endDateRequired={false}
          />
        </PFModal>
      </Box>
    </PFModal>
  );
};

export default DeliveryDateModal;

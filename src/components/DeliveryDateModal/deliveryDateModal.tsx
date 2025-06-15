"use client";

import React, { useState } from "react";
import { PFModal } from "@/components/PFModal";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { PFTextField } from "../PFTextField/pfTextField";
import FilterCalendar from "../FilterCalendar/filterCalendar";
import { useAppDispatch } from "@/redux/hooks";
import { setCurrentDate } from "@/redux/slice/delivery.slice";
import { usePaymentCard } from "@/screens/CheckOutPage/components/hook/usePaymentCard";
import dayjs from "dayjs";
import { PFDropdown } from "../PFDropdown";

const DeliveryDateModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isMealOpen, setIsMealOpen] = useState(false);
  // const [activeFilters, setActiveFilters] = useState<{ date: string | null }>({
  //     date: null,
  //   });
  const dispatch = useAppDispatch();
  const { mealDropdownOptions } = usePaymentCard();
  const onDateClose = () => setIsDateOpen(false);
  const handleDateClick = () => setIsDateOpen(true);
  const handleMealClick = () => setIsMealOpen(true);

  return (
    <PFModal
      isOpen={isOpen}
      onClose={onClose}
      width="500px"
      height="170px"
      radius="8px"
    >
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
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            position: "relative",
            width: "100%",
          }}
        >
          <PFTextField
            label="Select Date"
            placeholder="Choose a Date"
            labelClassName="mb-4 font-semibold text-sm"
            labelOnTop={true}
            readOnly={true}
            isRounded={true}
            endIcon={<CalendarTodayIcon className="h-4 w-4" />}
            sx={{
              "& .MuiInputBase-root": {
                borderRadius: "4px",
                width: "90%",
                cursor: "pointer",
              },
              "& .MuiInputBase-input": {
                cursor: "pointer",
              },
            }}
            handleClick={handleDateClick}
          />
          <PFTextField
            label="Select Delivery Window"
            labelClassName="mb-4 font-semibold text-sm"
            placeholder="Choose Delivery Window"
            labelOnTop={true}
            readOnly={true}
            isRounded={true}
            endIcon={<ArrowDropDownIcon />}
            sx={{
              "& .MuiInputBase-root": {
                borderRadius: "4px",
                width: "85%",
                cursor: "pointer",
              },
              "& .MuiInputBase-input": {
                cursor: "pointer",
              },
            }}
            handleClick={handleMealClick}
          />
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              position: "absolute",
              paddingRight: "20px",
              paddingLeft: "20px",
              right: "-25px",
              top: "40px",
              zIndex: 1,
            }}
          >
            <CloseIcon className="h-5 w-5" />
          </IconButton>
        </Box>
        <PFDropdown
          isOpen={isMealOpen}
          options={mealDropdownOptions}
          alignDialog={{ horizontal: "right" }}
          offset={{ horizontal: 118 }}
          maxHeight={250}
          dialogWidth={300}
          triggerIconRequired={false}
        />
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
              dispatch(setCurrentDate(formatted));
              onDateClose();
            }}
            calendarClassName="h-fit w-max"
            endDateRequired={false}
            onClose={onClose}
          />
        </PFModal>
      </Box>
    </PFModal>
  );
};

export default DeliveryDateModal;

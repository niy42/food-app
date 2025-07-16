/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import CancelIcon from "@/assets/svg/cancelIcon.svg";
import { PFDropdown } from "../PFDropdown";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import { FC } from "react";

interface DeliveryOptionCardProps {
  onRemoveRow?: () => void;
  onSelectDay?: (event: string) => void;
  onSelectDeliverySchedule?: (event: string) => void;
  selectedWeekDay: string;
  deliverySchedules: string;
  selectedDeliveries?: any[];
}

export const DeliveryOptionCard: FC<DeliveryOptionCardProps> = ({
  onRemoveRow,
  onSelectDay,
  selectedWeekDay,
  deliverySchedules,
  selectedDeliveries,
  onSelectDeliverySchedule,
}) => {
  return (
    <Box className="flex items-center gap-4">
      <Box className="flex-1">
        <PFDropdown
          isForm
          value={selectedWeekDay}
          options={DAYS_OF_WEEK.filter(
            (item) =>
           selectedWeekDay || !selectedDeliveries
                ?.map((item) => item?.weekDay)
                .includes(item?.value)
          )}
          dialogWidth={200}
          textFieldProps={{
            placeholder: 'Select Day'
          }}
          itemClassName="!py-1"
          onSelect={onSelectDay}
          itemTextClassName="text-sm"
        />
      </Box>
      <Box className="flex-1">
        <PFDropdown
          isForm
          options={TIME_PERIODS}
          dialogWidth={250}
          textFieldProps={{
            placeholder: 'Select Delivery Time'
          }}
          itemClassName="!py-1"
          value={deliverySchedules}
          onSelect={onSelectDeliverySchedule}
          itemTextClassName="text-sm"
        />
      </Box>
      <CancelIcon onClick={onRemoveRow} />
    </Box>
  );
};

import { Box } from "@mui/material";
import CancelIcon from "@/assets/svg/cancelIcon.svg";
import { PFDropdown } from "../PFDropdown";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import { FC } from "react";

interface DeliveryOptionCardProps {
  onRemoveRow?: () => void;
}

export const DeliveryOptionCard: FC<DeliveryOptionCardProps> = ({
  onRemoveRow,
}) => {
  return (
    <Box className="flex items-center gap-4">
      <Box className="flex-1">
        <PFDropdown
          isForm
          options={DAYS_OF_WEEK}
          dialogWidth={200}
          itemClassName="!py-1.5"
        />
      </Box>
      <Box className="flex-1">
        <PFDropdown
          isForm
          options={TIME_PERIODS}
          dialogWidth={250}
          itemClassName="!py-1.5"
        />
      </Box>
      <CancelIcon onClick={onRemoveRow} />
    </Box>
  );
};

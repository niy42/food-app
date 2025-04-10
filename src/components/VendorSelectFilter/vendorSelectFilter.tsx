import React, { FC } from "react";
import { PFModal } from "../PFModal";
import { Box, Typography } from "@mui/material";
import CancelIcon from "@/assets/svg/cancel-light.svg";
import RightIcon from "@/assets/svg/chevron-right.svg";
import { PFButton } from "../PFButton";
import { PFDropdown } from "../PFDropdown";

interface VendorSelectFilterProps {
  closeModal: () => void;
  isOpen: boolean;
}

const VendorSelectFilter: FC<VendorSelectFilterProps> = ({
  closeModal,
  isOpen,
}) => {
  return (
    <PFModal
      className="w-[345px] rounded-lg"
      isOpen={isOpen}
      onClose={closeModal}
    >
      <Box className="flex flex-col gap-y-4">
        <Box className="flex flex-row items-center justify-between text-textSecondaryGrey py-2">
          <Typography className="font-medium">Filter</Typography>
          <CancelIcon />
        </Box>
        <Box className="flex flex-col w-full gap-y-3">
          <button className="flex flex-row items-center justify-between text-textSecondaryGrey py-3 px-4 bg-textInitialGrey rounded-lg">
            <Typography className="!text-sm text-textSecondaryGrey">
              Location
            </Typography>
            {/* USe Modal instead */}
            <PFDropdown
              triggerComponent={<RightIcon />}
              title="Select location"
              dialogWidth={255}
              hasClose
              options={["Maitama", "Kuje", "Lugbe"]}
              dialogTitleClasses="!px-4"
              titleClassName="!text-sm !p-0 !font-medium"
              dialogClassName="py-2 !h-[216px]"
              dialogBodyClassName="h-[148px]"
            />
          </button>
          <button className="flex flex-row items-center justify-between text-textSecondaryGrey py-3 px-4 bg-textInitialGrey rounded-lg">
            <Typography className="!text-sm text-textSecondaryGrey">
              Dietary need
            </Typography>
            <RightIcon />
          </button>
          <button className="flex flex-row items-center justify-between text-textSecondaryGrey py-3 px-4 bg-textInitialGrey rounded-lg">
            <Typography className="!text-sm text-textSecondaryGrey">
              Cuisine type
            </Typography>
            <RightIcon />
          </button>
        </Box>
        <Box className="w-full">
          <PFButton className="w-full">Update</PFButton>
        </Box>
      </Box>
    </PFModal>
  );
};

export default VendorSelectFilter;

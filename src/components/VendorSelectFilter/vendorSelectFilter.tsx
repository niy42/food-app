import React, { FC } from "react";
import { PFModal } from "../PFModal";
import { Box, Typography } from "@mui/material";
import CancelIcon from "@/assets/svg/cancel-light.svg";
import RightIcon from "@/assets/svg/chevron-right.svg";
import CircleIcon from "@/assets/svg/roundCircle.svg";
import { PFButton } from "../PFButton";
import { PFDropdown } from "../PFDropdown";
import { vendorFilterOptions } from "./vendorSelectFilter.constant";

interface VendorSelectFilterProps {
  closeModal: () => void;
  isOpen: boolean;
}

const VendorSelectFilter: FC<VendorSelectFilterProps> = ({
  closeModal,
  isOpen,
}) => {
  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "center",
    horizontal: "right",
  };
  return (
    <PFModal
      className="w-[345px] rounded-lg !top-[60%] !left-[38%] sm:!left-[40%] xl:!top-[50%] xl:!left-[40%]"
      isOpen={isOpen}
      onClose={closeModal}
    >
      <Box className="flex flex-col gap-y-4">
        <Box className="flex flex-row items-center justify-between text-textSecondaryGrey py-2">
          <Typography className="font-medium">Filter</Typography>
          <button onClick={closeModal}>
            <CancelIcon />
          </button>
        </Box>
        <Box className="flex flex-col w-full gap-y-3">
          {vendorFilterOptions.map((item, index) => (
            <PFDropdown
              key={index}
              triggerComponent={
                <button
                  className="w-full flex flex-row items-center justify-between text-textSecondaryGrey py-3 px-4 bg-textInitialGrey rounded-lg"
                  key={index}
                >
                  <Typography className="!text-sm text-textSecondaryGrey">
                    {item.name}
                  </Typography>

                  <RightIcon />
                </button>
              }
              title={item.title}
              dialogWidth={255}
              hasClose
              hasCheck
              endIcon={<CircleIcon />}
              options={item.options}
              dialogTitleClasses="!px-4"
              titleClassName="!text-sm !p-0 !font-medium"
              dialogClassName="!max-h-[240px]"
              dialogBodyClassName="!h-[160px]"
              listItemIconClassName="!justify-end"
              itemClassName="!bg-tableGrey text-sm"
              menuListClassName="bg-white"
              alignDialog={alignDialog}
            />
          ))}
        </Box>
        <Box className="w-full">
          <PFButton className="w-full">Update</PFButton>
        </Box>
      </Box>
    </PFModal>
  );
};

export default VendorSelectFilter;

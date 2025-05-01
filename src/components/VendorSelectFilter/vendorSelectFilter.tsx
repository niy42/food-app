/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useState } from "react";
import { PFModal } from "../PFModal";
import { Box, Typography } from "@mui/material";
import CancelIcon from "@/assets/svg/cancel-light.svg";
import RightIcon from "@/assets/svg/chevron-right.svg";
import CircleIcon from "@/assets/svg/roundCircle.svg";
import { PFButton } from "../PFButton";
import { PFDropdown } from "../PFDropdown";
import { vendorFilterOptions } from "./vendorSelectFilter.constant";
import CloseIcon from "@/assets/svg/x-cancel.svg";
import { capitalizeWord } from "@/utils/helpers";

interface FiltersProps {
  priceTier?: string;
  cuisineType?: string;
  dietary?: string;
}

interface VendorSelectFilterProps {
  closeModal: () => void;
  isOpen: boolean;
  onFilter?: (event: FiltersProps) => void;
}

const VendorSelectFilter: FC<VendorSelectFilterProps> = ({
  closeModal,
  isOpen,
  onFilter,
}) => {
  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "center",
    horizontal: "left",
  };
  const [filters, setFilters] = useState<FiltersProps>({
    priceTier: "",
    cuisineType: "",
    dietary: "",
  });
  console.log(filters);

  return (
    <PFModal
      className="w-[345px] rounded-lg top-[60%] left-[56%]"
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

                  {(filters as any)?.[item?.key] ? (
                    <Box
                      className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Typography className="text-xs">
                        {capitalizeWord((filters as any)?.[item?.key])}
                      </Typography>
                      <CloseIcon
                        onClick={() => {
                          setFilters({ ...filters, [item?.key]: "" });
                        }}
                      />
                    </Box>
                  ) : (
                    <RightIcon />
                  )}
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
              dialogBodyClassName="!h-[200px]"
              listItemIconClassName="!justify-end"
              itemClassName="!bg-tableGrey text-sm"
              menuListClassName="bg-white"
              alignDialog={alignDialog}
              onSelect={(eventValue) => {
                setFilters({ ...filters, [item?.key]: eventValue });
              }}
            />
          ))}
        </Box>
        <Box className="w-full">
          <PFButton className="w-full" onClick={() => {
            onFilter?.(filters)
            setTimeout(() => {
              closeModal()
            }, 200);
            }}>
            Update
          </PFButton>
        </Box>
      </Box>
    </PFModal>
  );
};

export default VendorSelectFilter;

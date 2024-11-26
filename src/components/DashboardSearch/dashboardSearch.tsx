import React, { FC } from "react";
import { PFModal } from "../PFModal";
import { Typography } from "@mui/material";
import { PFMenuItem } from "../PFMenuItem/pfMenuItem";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import DP from "@/assets/image/dp.jpg";
import Image from "next/image";

export interface DashboardSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const DashboardSearch: FC<DashboardSearchProps> = ({ isOpen, onClose }) => {
  const modalSx = {
    alignItems: "start !important",
    justifyContent: "center",
    // top: "15%",
    "& .MuiBackdrop-root": {
      marginTop: "96px",
    },
  };
  return (
    <PFModal
      isOpen={isOpen}
      onClose={onClose}
      modalStyle={modalSx}
      className="!top-[280px] mt-2 -ml-3 w-[525px] rounded-2xl"
      disableEnforceFocus={isOpen}
    >
      <div className="flex flex-col gap-y-2">
        <Typography className="text-textColorGray500 text-xs">
          Search results
        </Typography>
        <div className="flex flex-col gap-y-3">
          {Array(6)
            .fill(null)
            .map((_, index) => (
              <PFMenuItem
                className="p-0"
                menuItemClassName=" p-0 flex flex-row items-center justify-between"
                key={index}
                startItem={
                  <div className="flex flex-row items-center gap-x-3">
                    <Image src={DP} alt="dp" className="w-9 h-9 rounded-full" />
                    <Typography className="font-medium">
                      Fatima Odili
                    </Typography>
                  </div>
                }
                centerItem={<CancelIcon className="text-textColorGray500" />}
              />
            ))}
        </div>
      </div>
    </PFModal>
  );
};

export default DashboardSearch;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { PFDropdown } from "@/components/PFDropdown";

const PauseOrderModal = ({
  isOpen,
  handleClose,
  member,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
}) => {
  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Pause order
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              How long do you want to pause{" "}
              <span className="font-bold">{`${member?.name || ""}'s`}</span>{" "}
              order?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <PFDropdown options={[]} isForm />
        <div className="flex flex-row gap-x-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            onClick={handleClose}
          >
            No, cancel
          </PFButton>
          <PFButton className="flex-1">Pause order</PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default PauseOrderModal;

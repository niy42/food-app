import React from "react";
import { PFModal } from "../PFModal";
import { Typography } from "@mui/material";
import { PFButton } from "../PFButton";

const SuccessfulPantryModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void; }) => {
  return (
    <PFModal className="rounded-lg" isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center justify-center gap-y-10">
        <Typography className="text-[22px] !font-cormorant font-bold">
          Changes saved successfully
        </Typography>
        <PFButton>Close</PFButton>
      </div>
    </PFModal>
  );
};

export default SuccessfulPantryModal;

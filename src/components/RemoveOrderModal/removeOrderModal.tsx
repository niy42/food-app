import React, { FC } from "react";
import { PFModal } from "../PFModal";
import Cancel from "@/assets/svg/cancel-light.svg";
import { Typography } from "@mui/material";

export interface RemoveOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRemoveOrder?: () => void;
  onKeepOrder?: () => void;
}

const RemoveOrderModal: FC<RemoveOrderModalProps> = ({
  isOpen,
  onClose,
  onRemoveOrder,
  onKeepOrder,
}) => {
  return (
    <PFModal isOpen={isOpen} onClose={onClose} className="rounded-lg">
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-col gap-y-1">
          <div className="flex flex-row items-center justify-between">
            <Typography className="font-bold !font-cormorant">
              Remove order
            </Typography>
            <Cancel onClick={onClose} />
          </div>
          <Typography className="w-[90%] text-xs">
            Are you sure you want to remove{" "}
            <span className="font-bold">Olivia Rhye&apos;s</span> menu from the
            order
          </Typography>
        </div>
        <div className="flex flex-row gap-x-2">
          <button
            className="flex-1 border border-solid border-otpBorder rounded-full py-[5px] px-3 font-semibold text-xs"
            onClick={onRemoveOrder}
          >
            Yes, remove order
          </button>
          <button
            className="flex-1 bg-orange rounded-full py-[5px] px-3 font-semibold text-xs !text-white"
            onClick={onKeepOrder}
          >
            No, keep order
          </button>
        </div>
      </div>
    </PFModal>
  );
};

export default RemoveOrderModal;

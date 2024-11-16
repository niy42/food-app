import React, { FC } from "react";
import { PFModal } from "../PFModal";
import Cancel from "@/assets/svg/cancel-light.svg";
import { Typography } from "@mui/material";

export interface CancelOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancelOrder?: () => void;
  onKeepOrder?: () => void;
}

const CancelOrderModal: FC<CancelOrderModalProps> = ({
  isOpen,
  onClose,
  onCancelOrder,
  onKeepOrder,
}) => {
  return (
    <PFModal isOpen={isOpen} onClose={onClose} className="rounded-lg">
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-col gap-y-1">
          <div className="flex flex-row items-center justify-between">
            <Typography className="font-bold !font-cormorant">
              Cancel order
            </Typography>
            <Cancel onClick={onClose} />
          </div>
          <Typography className="w-[90%] text-xs">
            Are you sure you want to cancel{" "}
            <span className="font-bold">Order #00001</span> from taking place
          </Typography>
        </div>
        <div className="flex flex-row gap-x-2">
          <button
            className="flex-1 border border-solid border-otpBorder rounded-full py-[5px] px-3 font-semibold text-xs"
            onClick={onCancelOrder}
          >
            Yes, Cancel order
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

export default CancelOrderModal;

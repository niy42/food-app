/* ./TeamModals/ActivateOrderModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { unPauseMemberOrders } from "@/service/team.service";

export const ActivateOrderModal = ({
  isOpen,
  handleClose,
  member,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
  handleFetchTeamGroup: () => void;
}) => {
  const { successToast, errorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleActivateOrder = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        teamMemberId: member?.groupMemberId,
        pauseOrderTill: null,
      };
      await unPauseMemberOrders(reqData);
      successToast("Member orders activated");
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.error("Activate error:", error);
      errorToast(error.message || "Failed to activate orders");
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Activate Order
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Do you want to activate{" "}
              <span className="font-bold">{`${member?.name || ""}'s`}</span>{" "}
              order?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <div className="flex flex-col gap-y-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-sm text-textSecondaryGrey"
            onClick={handleClose}
          >
            No, cancel
          </PFButton>
          <PFButton
            className="flex-1 text-sm"
            onClick={handleActivateOrder}
            loading={isLoading}
          >
            Activate Order
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

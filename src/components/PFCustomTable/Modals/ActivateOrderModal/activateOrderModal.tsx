/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { unPauseMemberOrders } from "@/service/team.service";

const ActivateOrderModal = ({
  isOpen,
  handleClose,
  member,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  member: any;
}) => {
  const { successToast, errorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleActivateOrder = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        teamMemberId: member.id,
      };
      console.log("unPauseMemberOrders payload:", reqData);
      const response = await unPauseMemberOrders(reqData);
      console.log("unPauseMemberOrders response:", response);
      successToast("Member orders activated");
      handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Activate order
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Do you want to activate{" "}
              <span className="font-bold">{`${member?.name || ""}'s`}</span>{" "}
              order?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>

        <div className="flex flex-row gap-x-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            onClick={handleClose}
          >
            No, cancel
          </PFButton>
          <PFButton
            className="flex-1"
            onClick={handleActivateOrder}
            loading={isLoading}
          >
            Activate order
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default ActivateOrderModal;

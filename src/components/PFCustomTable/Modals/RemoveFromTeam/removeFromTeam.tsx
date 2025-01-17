/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";
import { removeMemberFromBusiness } from "@/service/team.service";

const RemoveFromTeam = ({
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
  const { business } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const { successToast, errorToast } = useToast();

  const handleRemoveFromTeam = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        teamMemberId: member.id,
      };
      await removeMemberFromBusiness(reqData);
      successToast(`Team Member removed from ${business?.name || ""}`);
      handleClose();
      await handleFetchTeamGroup();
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
              Remove team member
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to remove{" "}
              <span className="font-bold">{member?.name || ""}</span> from{" "}
              <span className="font-bold">{business?.name || ""}</span>?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <div className="flex flex-row gap-x-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            onClick={handleRemoveFromTeam}
            loading={isLoading}
          >
            Yes, remove
          </PFButton>
          <PFButton className="flex-1" onClick={handleClose}>
            No, cancel
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default RemoveFromTeam;

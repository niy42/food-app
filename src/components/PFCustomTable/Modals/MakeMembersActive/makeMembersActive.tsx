/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { toggleMemberActive } from "@/service/team.service";

const MakeMembersActive = ({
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

  const handleActivateMembers = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        teamMemberId: member?.groupMemberId,
      };
      await toggleMemberActive(reqData);
      await handleFetchTeamGroup();
      successToast("Member status activated");
      handleClose();
    } catch (error: any) {
      console.error(error);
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
              Make team member active?
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to Make{" "}
              <span className="font-bold">{member?.name || ""}</span> inactive?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <div className="flex flex-row gap-x-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            onClick={handleActivateMembers}
            loading={isLoading}
          >
            Yes, make active
          </PFButton>
          <PFButton className="flex-1" onClick={handleClose}>
            No, cancel
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default MakeMembersActive;

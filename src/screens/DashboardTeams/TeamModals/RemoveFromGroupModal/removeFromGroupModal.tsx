/* ./TeamModals/RemoveFromGroupModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { removeMemberFromGroup } from "@/service/team.service";

export const RemoveFromGroupModal = ({
  isOpen,
  handleClose,
  member,
  groupId,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
  groupId: number;
  handleFetchTeamGroup: () => void;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { successToast, errorToast } = useToast();

  const handleRemoveFromGroup = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        groupId,
        teamMemberIds: member?.teamMemberId ? [member.teamMemberId] : [],
      };

      await removeMemberFromGroup(reqData);
      successToast(`Team member removed from group`);
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.error("Remove from group error:", error);
      errorToast(error.message || "Failed to remove member from group");
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Remove from Group
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to remove{" "}
              <span className="font-bold">{member?.name || ""}</span> from
              group?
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
            onClick={handleRemoveFromGroup}
            loading={isLoading}
          >
            Yes, remove
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

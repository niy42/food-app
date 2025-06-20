/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { removeMemberFromGroup } from "@/service/team.service";

const RemoveTeamMember = ({
  isOpen,
  handleClose,
  member,
  group,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  member: any;
  group: any;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { successToast, errorToast } = useToast();

  const handleRemoveTeamMember = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        groupId: group.id,
        teamMemberIds: member?.groupMemberId ? [member.groupMemberId] : [],
      };
      await removeMemberFromGroup(reqData);
      successToast(`Team Member removed from ${group.groupName || ""}`);
      await handleFetchTeamGroup();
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
              Remove from group
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to disable{" "}
              <span className="font-bold">{member?.name || ""}</span> from{" "}
              <span className="font-bold">{group ? group.groupName : ""}</span>?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <div className="flex flex-row gap-x-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            loading={isLoading}
            onClick={handleRemoveTeamMember}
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

export default RemoveTeamMember;

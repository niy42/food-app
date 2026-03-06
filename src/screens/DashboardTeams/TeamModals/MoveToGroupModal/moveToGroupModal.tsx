/* ./TeamModals/MoveToGroupModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography, Select, MenuItem } from "@mui/material";
import React, { useState, useEffect } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { addMemberToGroup, getTeamGroups } from "@/service/team.service";

export const MoveToGroupModal = ({
  isOpen,
  handleClose,
  member,
  currentGroupId,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
  currentGroupId: number;
  handleFetchTeamGroup: () => void;
}) => {
  const { successToast, errorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const { data } = await getTeamGroups();
        setGroups(data.groups || []);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      }
    };
    if (isOpen) fetchGroups();
  }, [isOpen]);

  const handleMoveToGroup = async () => {
    if (!selectedGroupId) return;
    setIsLoading(true);
    try {
      const reqData = {
        groupId: selectedGroupId,
        teamMemberIds: [member?.teamMemberId],
      };

      await addMemberToGroup(reqData);
      successToast("Member moved to group");
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.error("Move to group error:", error);
      errorToast(error.message || "Failed to move member to group");
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Move to Another Group
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Where do you want to move{" "}
              <span className="font-bold">{member?.name || ""}</span> to?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <Select
          value={selectedGroupId || ""}
          onChange={(e) => setSelectedGroupId(Number(e.target.value))}
          displayEmpty
          size="small"
        >
          <MenuItem value="" disabled>
            Select a group
          </MenuItem>
          {groups
            .filter((group) => group.id !== currentGroupId)
            .map((group) => (
              <MenuItem key={group.id} value={group.id}>
                {group.name}
              </MenuItem>
            ))}
        </Select>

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
            onClick={handleMoveToGroup}
            loading={isLoading}
            disabled={!selectedGroupId}
          >
            Move
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

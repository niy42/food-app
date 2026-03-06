/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { PFDropdown } from "@/components/PFDropdown";
import useMoveTeamMember from "./hooks/useMoveTeamMember";

const MoveTeamMember = ({
  isOpen,
  handleClose,
  member,
  groups,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleFetchTeamGroup: () => void;
  handleClose: () => void;
  member: any;
  groups: any;
}) => {
  const {
    groupsOptions,
    handleGroupSelect,
    isLoading,
    handleMoveToAnotherGroup,
  } = useMoveTeamMember({
    groups,
    member,
    handleClose,
    handleFetchTeamGroup,
  });
  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Move to another group
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Where do you want to move{" "}
              <span className="font-bold">{member?.name || ""}</span> to?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        <PFDropdown
          options={groupsOptions}
          isForm
          hasSearch
          itemTextClassName="!font-medium"
          onSelect={handleGroupSelect}
          textFieldProps={{ className: "!h-12" }}
          maxHeight={200}
          menuListClassName="!gap-y-0"
          itemClassName="!p-1"
        />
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
            loading={isLoading}
            onClick={handleMoveToAnotherGroup}
          >
            Move team members
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default MoveTeamMember;

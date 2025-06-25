/* ./TeamModals/ToggleActiveModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { toggleMemberActive } from "@/service/team.service";

export const ToggleActiveModal = ({
  isOpen,
  handleClose,
  member,
  handleFetchTeamGroup,
  isActive,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
  handleFetchTeamGroup: () => void;
  isActive: boolean;
}) => {
  const { successToast, errorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleActive = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        teamMemberId: member?.groupMemberId,
        isActive,
      };
      await toggleMemberActive(reqData);
      successToast(`Member ${isActive ? "activated" : "deactivated"}`);
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.error("Toggle active error:", error);
      errorToast(error.message || "Failed to toggle member status");
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              {isActive ? "Make Active" : "Make Inactive"}
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to make{" "}
              <span className="font-bold">{member?.name || ""}</span>{" "}
              {isActive ? "active" : "inactive"}?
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
            onClick={handleToggleActive}
            loading={isLoading}
          >
            {isActive ? "Make Active" : "Make Inactive"}
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

/* ./TeamModals/ReInviteMemberModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";

export const ReInviteMemberModal = ({
  isOpen,
  handleClose,
  member,
  handleReInvite,
  handleFetchTeamGroup,
  loading,
}: {
  isOpen: boolean;
  handleClose: () => void;
  member: any;
  handleReInvite: () => Promise<void>;
  handleFetchTeamGroup: () => Promise<void>;
  loading: boolean;
}) => {
  const onConfirmReInvite = async () => {
    try {
      await handleReInvite();
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.error("Re-invite modal error:", error);
    }
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Re-invite Member
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to re-invite{" "}
              <span className="font-bold">{member?.name || ""}</span>?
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
            onClick={onConfirmReInvite}
            loading={loading}
          >
            Yes, re-invite
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

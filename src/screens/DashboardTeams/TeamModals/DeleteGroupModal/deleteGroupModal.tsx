/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { useToast } from "@/utils/useToast";
import { deleteGroup } from "@/service/team.service";

const DeleteGroupModal = ({
  isOpen,
  handleClose,
  group,
  handleFetchTeamGroup,
}: {
  isOpen: boolean;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  group: any;
}) => {
  const { successToast, errorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteGroup = async () => {
    setIsLoading(true);
    try {
      await deleteGroup({ groupId: group.id });
      successToast(`${group.groupName} successfully deleted!!`);
      handleClose();
      await handleFetchTeamGroup();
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
              Delete group
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Are you sure you want to delete{" "}
              <span className="font-bold">{`${group?.groupName || ""}'s`}</span>{" "}
              group?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>

        <div className="flex flex-col gap-y-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-textSecondaryGrey"
            onClick={handleDeleteGroup}
            loading={isLoading}
          >
            Yes, delete
          </PFButton>
          <PFButton className="flex-1" onClick={handleClose}>
            No, cancel
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default DeleteGroupModal;

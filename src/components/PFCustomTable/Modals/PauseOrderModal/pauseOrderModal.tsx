/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { PFDropdown } from "@/components/PFDropdown";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { getDateNDaysFromToday } from "@/utils/utils";
import { pauseMemberOrders } from "@/service/team.service";
import { useToast } from "@/utils/useToast";

const PauseOrderModal = ({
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
  const [isTextField, setIsTextField] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [daysValue, setDaysValue] = useState(0);
  const pauseOptions = [
    {
      name: "1 day",
      value: 1,
    },
    {
      name: "7 days",
      value: 7,
    },
    {
      name: "14 days",
      value: 14,
    },
    {
      name: "30 days",
      value: 30,
    },
    {
      name: "Custom",
      value: 0,
    },
  ];

  const textFieldProps = {
    placeholder: "Pause order for..",
  };

  const onSelect = (value: number) => {
    if (value === 0) {
      setIsTextField(true);
    }
    setDaysValue(value);
  };

  const handlePauseOrder = async () => {
    setIsLoading(true);
    try {
      const futureData = getDateNDaysFromToday(daysValue || 0);
      const reqData = {
        teamMemberId: member.id,
        pauseOrderTill: futureData,
      };
      const response = await pauseMemberOrders(reqData);
      console.log("Pause API response:", response);
      successToast("Member orders paused");
      handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      console.log(error);
      console.error("Pause error:", error.message);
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
              Pause order
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              How long do you want to pause{" "}
              <span className="font-bold">{`${member?.name || ""}'s`}</span>{" "}
              order?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>
        {isTextField ? (
          <PFTextField
            type="number"
            endIcon="Days"
            onChange={(e: any) => setDaysValue(parseInt(e.target.value))}
          />
        ) : (
          <PFDropdown
            options={pauseOptions}
            isForm
            itemTextClassName="!font-medium"
            textFieldProps={textFieldProps}
            onSelect={onSelect}
          />
        )}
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
            onClick={handlePauseOrder}
            loading={isLoading}
          >
            Pause order
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default PauseOrderModal;

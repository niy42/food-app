/* ./TeamModals/PauseOrderModal.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFModal } from "@/components/PFModal";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@/assets/svg/cancel-light.svg";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { getDateNDaysFromToday } from "@/utils/utils";
import { pauseMemberOrders } from "@/service/team.service";
import { useToast } from "@/utils/useToast";

export const PauseOrderModal = ({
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
  const [daysValue, setDaysValue] = useState<number | null>(null);
  const [isCustom, setIsCustom] = useState(false);
  const buttonOptions = [
    { label: "1 day", value: 1 },
    { label: "7 days", value: 7 },
    { label: "14 days", value: 14 },
    { label: "30 days", value: 30 },
    { label: "Custom", value: null },
  ];

  const handleSelect = (value: number | null) => {
    if (value === null) {
      setIsCustom(true);
      setDaysValue(null);
    } else {
      setIsCustom(false);
      setDaysValue(value);
    }
  };

  const handleCustomChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = parseInt(e.target.value) || null;
    setDaysValue(value);
  };

  const handlePauseOrder = async () => {
    if (daysValue === null || daysValue <= 0) return;
    setIsLoading(true);
    try {
      const futureDate = getDateNDaysFromToday(daysValue);
      const reqData = {
        teamMemberId: member?.groupMemberId,
        pauseOrderTill: futureDate,
      };
      await pauseMemberOrders(reqData);
      successToast("Member orders paused");
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      errorToast(error.message || "Failed to pause orders");
    }
    setIsLoading(false);
  };

  return (
    <PFModal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col gap-y-6 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant text-lg">
              Pause order
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              How long do you want to pause{" "}
              <span className="font-bold">{`${
                member?.name || "Phoenix Baker"
              }'s`}</span>{" "}
              orders?
            </Typography>
          </div>
          <CloseIcon onClick={handleClose} className="cursor-pointer" />
        </div>

        <div className="flex flex-wrap gap-2">
          {buttonOptions.map((option) => (
            <PFButton
              key={option.label}
              variant="outlined"
              className={`border border-solid border-otpBorder text-sm text-textSecondaryGrey ${
                daysValue === option.value
                  ? "bg-orange text-white"
                  : "bg-transparent"
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </PFButton>
          ))}
        </div>
        {isCustom && (
          <PFTextField
            type="number"
            placeholder="Pause order for.."
            endIcon="Days"
            onChange={handleCustomChange}
            value={daysValue !== null ? daysValue : ""}
          />
        )}
        <div className="flex flex-col gap-y-2">
          <PFButton
            variant="outlined"
            className="flex-1 bg-transparent border border-solid border-otpBorder text-sm text-textSecondaryGrey"
            onClick={handleClose}
          >
            No, cancel
          </PFButton>
          <PFButton
            className="flex-1 text-sm bg-orange text-white hover:bg-orange-600"
            onClick={handlePauseOrder}
            disabled={daysValue === null || daysValue <= 0}
            loading={isLoading}
          >
            Pause order
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

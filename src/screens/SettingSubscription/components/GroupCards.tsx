// GroupCard.tsx
import React from "react";
import { Typography } from "@mui/material";
import { GroupProps } from "../hooks/useSettingSubscription";

interface GroupCardProps {
  groupItem: GroupProps;
  index: number;
  onEditClick: (groupItem: GroupProps) => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({
  groupItem,
  index,
  onEditClick,
}) => {
  const capitalizeFirstLetter = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className="flex flex-col gap-y-3 w-full">
      <div className="gap-2 sm:w-full h-auto">
        <div
          className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-2 h-28"
          key={index}
        >
          <div className="flex flex-row items-center justify-between">
            <span className="bg-otpBorder p-1 text-xs font-semibold rounded-2xl">
              {groupItem?.name === "Others"
                ? "Default"
                : capitalizeFirstLetter(groupItem.name)}
            </span>
            <button
              className="text-xs underline"
              onClick={() => onEditClick(groupItem)}
            >
              Edit
            </button>
          </div>
          <span className="text-xs">
            {groupItem.member_percentage === 100 ? "Solo" : "Split"} payment
          </span>
          <div className="flex flex-col gap-y-1">
            <Typography className="text-xs">
              Management:{" "}
              <span className="font-semibold">
                {groupItem.management_percentage}%
              </span>
            </Typography>
            <Typography className="text-xs">
              Team members:{" "}
              <span className="font-semibold">
                {groupItem.member_percentage}%
              </span>
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { Box, Typography } from "@mui/material";
import styles from "./profileCard.module.css";
import EmptyState from "@/assets/svg/empty-orders-state.svg";
import DP from "@/assets/image/user-default.png";

interface Invitee {
  avatarUrl?: string;
  first_name?: string;
  last_name?: string;
  phone_no?: string;
}

interface TeamMember {
  invitee?: Invitee;
  email?: string;
  role?: {
    isActive?: boolean;
    name?: string;
    orderPausedTill?: string;
  };
  unverified?: boolean;
  name?: string;
}

const ProfileCard = ({ teamMember }: { teamMember: TeamMember | null }) => {
  const orderRecord: any = [];

  const displayName =
    teamMember?.name ||
    `${teamMember?.invitee?.first_name || ""} ${
      teamMember?.invitee?.last_name || ""
    }`.trim() ||
    "";
  const displayEmail = teamMember?.email || "";

  return (
    <div
      className={`${styles.noScrollBar} min-w-96 overflow-x-scroll h-dvh p-4 bg-white rounded-lg shadow-md`}
    >
      <div className="flex gap-2 items-center mb-4">
        <PFAvatarVisual
          className={`rounded-full border border-solid border-textColor ${
            teamMember?.unverified && "blur-[6px]"
          }`}
          size={30}
          imageLink={teamMember?.invitee?.avatarUrl || DP}
        />
        <div className="flex flex-col">
          <Typography className="!text-sm">{displayName}</Typography>
          <Typography className="!text-[10px] !text-textColorGray500">
            {displayEmail}
          </Typography>
        </div>
      </div>

      <Box className="grid grid-cols-2 gap-x-6">
        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className="text-xs text-textColorGray500 font-normal">
              Phone number
            </span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.invitee?.phone_no || ""}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-textColorGray500 font-normal">
              Status
            </span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.role?.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </Box>

        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className="text-xs text-textColorGray500">Role</span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.role?.name || "staff"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-textColorGray500">Order status</span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.role?.orderPausedTill ? "On" : "Paused"}
            </span>
          </div>
        </Box>

        <h3 className="text-lg font-cormorant font-semibold mb-5 mt-4 col-span-2">
          Meal schedule
        </h3>
        {orderRecord && !!orderRecord?.length ? (
          orderRecord.map((items: any) => (
            <div key={items.id} className="flex flex-col gap-1 mb-4">
              <h4 className="text-textColorGray500 text-xs">{items.day}</h4>
              <p className="text-textColor text-xs">{items.food}</p>
              <p className="text-textColor text-xs">{items.drink}</p>
            </div>
          ))
        ) : (
          <div className="h-full col-span-2 mt-4 flex flex-col items-center justify-center text-center gap-y-2">
            <EmptyState className="h-[100px] w-[100px]" />
            <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
              No meal schedule
            </Typography>
            <Typography className=" text-center text-xs font-medium text-textColor">
              Team member does not have any meal schedule yet.
            </Typography>
          </div>
        )}
      </Box>
    </div>
  );
};

export default ProfileCard;

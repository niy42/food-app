/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { Box, Typography } from "@mui/material";
import styles from "./profileCard.module.css";
import EmptyState from "@/assets/svg/empty-orders-state.svg";
import DP from "@/assets/image/user-default.png";

const ProfileCard = ({ teamMember }: { teamMember: any }) => {

  // const orderRecord = [
  //   {
  //     id: 1,
  //     day: "MONDAY",
  //     food: "Jollof Rice and Beef",
  //     drink: "Fruit Salad",
  //   },
  //   {
  //     id: 2,
  //     day: " WEDNESDAY",
  //     food: "Stir-fry Spaghetti",
  //     drink: "Fruit Salad",
  //   },
  //   {
  //     id: 3,
  //     day: " MONDAY",
  //     food: "Jollof Rice and Beef",
  //     drink: "Fruit Salad",
  //   },
  //   {
  //     id: 4,
  //     day: " TUESDAY",
  //     food: "Stir-fry Spaghetti",
  //     drink: "Fruit Salad",
  //   },
  //   {
  //     id: 5,
  //     day: " THURSDAY",
  //     food: "Jollof Rice and Beef",
  //     drink: "Fruit Salad",
  //   },
  //   {
  //     id: 6,
  //     day: " TUESDAY",
  //     food: "Stir-fry Spaghetti",
  //     drink: "Fruit Salad",
  //   },
  // ];

  const orderRecord: any = [];

  console.log(teamMember);

  return (
    <div
      className={`${styles.noScrollBar} min-w-96 overflow-x-scroll h-full p-4 bg-white rounded-lg shadow-md`}
    >
      <div className="flex items-center mb-4">
        <PFAvatarVisual
          className=" rounded-full"
          size={48}
          imageLink={teamMember?.invitee?.avatarUrl || DP}
        />
        <div className="ml-4">
          <h2 className="text-lg font-semibold !font-cormorant">{`${
            teamMember?.invitee?.first_name || ""
          } ${teamMember?.invitee?.last_name || ""}`}</h2>
          <p className="text-sm text-gray-500">{teamMember?.email || ""}</p>
        </div>
      </div>

      <Box className="grid grid-cols-2 gap-x-6">
        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal">
              Phone number
            </span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.invitee?.phone_no || "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal">
              Status
            </span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.role?.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </Box>

        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500">Role</span>
            <span className="text-textColor text-sm font-medium">
              {teamMember?.role?.name || "staff"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500">Order status</span>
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

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { Box } from "@mui/material";
import styles from "./profileCard.module.css";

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
  return (
    <div
      className={`${styles.noScrollBar} min-w-96 overflow-x-scroll h-full p-4 bg-white rounded-lg shadow-md`}
    >
      <div className="flex items-center mb-4">
        <PFAvatarVisual
          className=" rounded-full"
          size={48}
          imageLink={teamMember?.invitee?.avatarUrl || TableAvatar}
        />
        <div className="ml-4">
          <h2 className="text-lg font-semibold">{`${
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
              {teamMember?.invitee?.phone_no || ""}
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
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Role
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              {teamMember?.role?.name || ""}
            </span>
          </div>
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Order status
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              {teamMember?.role?.orderPausedTill ? "On" : "Paused"}
            </span>
          </div>
        </Box>

        {/* <h3 className="text-lg font-cormorant font-semibold mb-5 mt-4 col-span-2">
          Meal schedule
        </h3>
        {orderRecord.map((items) => (
          <div key={items.id} className="flex flex-col gap-1 mb-4">
            <h4 className="text-textColorGray500 font-normal font-jost text-xs">
              {items.day}
            </h4>
            <p className="text-textColor text-xs font-normal font-jost">
              {items.food}
            </p>
            <p className="text-textColor text-xs font-normal font-jost">
              {items.drink}
            </p>
          </div>
        ))} */}
      </Box>
    </div>
  );
};

export default ProfileCard;

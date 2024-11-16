import React from "react";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { Box } from "@mui/material";
import styles from "./profileCard.module.css"

const ProfileCard = () => {
  const orderRecord = [
    {
      id: 1,
      day: "MONDAY",
      food: "Jollof Rice and Beef",
      drink: "Fruit Salad",
    },
    {
      id: 2,
      day: " WEDNESDAY",
      food: "Stir-fry Spaghetti",
      drink: "Fruit Salad",
    },
    {
      id: 3,
      day: " MONDAY",
      food: "Jollof Rice and Beef",
      drink: "Fruit Salad",
    },
    {
      id: 4,
      day: " TUESDAY",
      food: "Stir-fry Spaghetti",
      drink: "Fruit Salad",
    },
    {
      id: 5,
      day: " THURSDAY",
      food: "Jollof Rice and Beef",
      drink: "Fruit Salad",
    },
    {
      id: 6,
      day: " TUESDAY",
      food: "Stir-fry Spaghetti",
      drink: "Fruit Salad",
    },
  ];
  return (
    <div className={`${styles.noScrollBar} min-w-96 overflow-x-scroll h-full p-4 bg-purple-50 rounded-lg shadow-md`}>
      <div className="flex items-center mb-4">
        <PFAvatarVisual
          className=" rounded-full"
          size={48}
          imageLink={TableAvatar}
        />
        <div className="ml-4">
          <h2 className="text-lg font-semibold">Olivia Rhye</h2>
          <p className="text-sm text-gray-500">oliviarhye@mail.com</p>
        </div>
      </div>

      <Box className="grid grid-cols-2 gap-x-6">
        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Phone number
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              0801 234 5678
            </span>
          </div>
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Status
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              Active
            </span>
          </div>
        </Box>

        <Box className="flex flex-col gap-3">
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Role
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              Product Manager
            </span>
          </div>
          <div className="flex flex-col">
            <span className=" text-xs text-textColorGray500 font-normal font-jost">
              Order status
            </span>
            <span className="text-textColor text-sm font-medium font-jost">
              On
            </span>
          </div>
        </Box>

        <h3 className="text-lg font-cormorant font-semibold mb-5 mt-4 col-span-2">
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
        ))}

      </Box>
    </div>
  );
};

export default ProfileCard;

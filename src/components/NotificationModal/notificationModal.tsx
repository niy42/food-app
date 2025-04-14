import { Box, Typography } from "@mui/material";
import React from "react";
import { PFModal } from "../PFModal";
import NotificationIcon from "@/assets/svg/bell.svg";
import OrderCheck from "@/assets/svg/check-circle.svg";
import Rider from "@/assets/svg/rider.svg";
import Truck from "@/assets/svg/truck.svg";
import CancelOrder from "@/assets/svg/x-square.svg";
import CheckOrder from "@/assets/svg/check-square.svg";

const NotificationModal = () => {
  return (
    <PFModal isOpen onClose={() => {}} className="w-[327px] rounded-lg">
      <Box className="flex flex-col gap-y-4">
        <Box className="flex flex-row items-center justify-between">
          <Box className="flex flex-row items-center gap-x-3">
            <NotificationIcon />
            <Typography className="text-sm text-textSecondaryGrey font-medium">
              Notifications
            </Typography>
          </Box>
          <Box className="flex flex-row gap-x-2">
            <button className="border border-solid border-otpBorder rounded py-1 px-2 text-textSecondaryGrey text-xs">
              More
            </button>
            <button className="border-none rounded py-1 px-2 bg-pfOrange text-textSecondaryGrey text-xs">
              Clear All
            </button>
          </Box>
        </Box>
        <Box className="flex flex-col gap-y-4 w-full">
          <button className="flex flex-row gap-x-3 items-center text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full">
            <OrderCheck />
            Vendor 001 accepted your order.
          </button>
          <button className="flex flex-row gap-x-3 items-center text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full">
            <Rider />
            Rider A has been assigned.
          </button>
          <button className="flex flex-row gap-x-3 items-center text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full">
            <Truck />
            You order has been picked up by Rider A.
          </button>
          <button className="flex flex-row gap-x-3 items-center text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full">
            <CheckOrder />
            Order delivered successfully.
          </button>
          <button className="flex flex-row gap-x-3 items-center text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full">
            <CancelOrder />
            Kitchen cubes rejected your order.
          </button>
        </Box>
      </Box>
    </PFModal>
  );
};

export default NotificationModal;

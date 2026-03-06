/* eslint-disable @typescript-eslint/no-explicit-any */

import { Box, Typography } from "@mui/material";
import React, { FC } from "react";
import { PFModal } from "../PFModal";
import NotificationIcon from "@/assets/svg/bell.svg";
import useNotificationModal from "./hooks/useNotificationModal";
import EmptyState from "@/assets/svg/orders-empty.svg";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notificationClassName?: string;
}

const NotificationModal: FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notificationClassName,
}) => {
  const { allNotifications, toggleShowMore, clearNotifications } =
    useNotificationModal();
  return (
    <PFModal
      isOpen={isOpen}
      onClose={onClose}
      className={`w-[327px] rounded-lg ${
        !allNotifications?.length
          ? `md:!top-[30%] ${notificationClassName}`
          : allNotifications?.length > 2
          ? "md:!top-[44%]"
          : "md:!top-[30%]"
      } !left-auto !-right-[4%]`}
    >
      <Box className="flex flex-col gap-y-4">
        <Box className="flex flex-row items-center justify-between">
          <Box className="flex flex-row items-center gap-x-3">
            <NotificationIcon />
            <Typography className="text-sm text-textSecondaryGrey font-medium">
              Notifications
            </Typography>
          </Box>
          <Box className="flex flex-row gap-x-2">
            {!!allNotifications?.length ? (
              <>
                <button
                  className="border border-solid border-otpBorder rounded py-1 px-2 text-textSecondaryGrey text-xs"
                  onClick={toggleShowMore}
                >
                  {allNotifications?.length > 2 ? "Less" : "More"}
                </button>
                <button
                  className="border-none rounded py-1 px-2 bg-pfOrange text-textSecondaryGrey text-xs"
                  onClick={clearNotifications}
                >
                  Clear All
                </button>
              </>
            ) : null}
          </Box>
        </Box>
        {!!allNotifications?.length ? (
          <Box className="flex flex-col gap-y-4 w-full">
            {allNotifications?.map((item: any, index) => (
              <button
                className="flex gap-1 flex-col items-start text-left rounded-lg py-3 px-4 text-xs text-textSecondaryGrey bg-textInitialGrey w-full"
                key={index}
              >
                <b>{item?.title}</b>
                {item?.content}
              </button>
            ))}
          </Box>
        ) : (
          <Box className="flex flex-col gap-y-4 items-center justify-center w-full">
            <EmptyState className="w-40 h-40" />
            <Typography className="text-sm text-textSecondaryGrey font-medium text-center">
              No notifications yet
            </Typography>
          </Box>
        )}
      </Box>
    </PFModal>
  );
};

export default NotificationModal;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect, useState } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, Typography } from "@mui/material";
import { CashViewer } from "@/components/CashViewer";
import useUser from "@/utils/useUser";
import { TIME_PERIODS } from "@/constants";
//import { capitalizeFirstLetter } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { setSettingTab } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { PFButton } from "@/components/PFButton";
import DeliveryDateModal from "@/components/DeliveryDateModal/deliveryDateModal";

export interface PaymentCardProps {
  handlePay: () => void;
  onScheduleDelivery?: (event: {
    date: string;
    deliveryWindow: string;
  }) => void;
  totalAmount: number;
  checkoutTotalPaidAmount: number;
  totalDeliveryFee: number;
  isLoadingPayment?: boolean;
  isDisablePayment?: boolean;
  scheduledWindow: {
    date: string;
    deliveryWindow: string;
  };
}

const PaymentCard: FC<PaymentCardProps> = ({
  handlePay,
  totalAmount,
  isLoadingPayment,
  checkoutTotalPaidAmount,
  isDisablePayment,
  scheduledWindow,
  totalDeliveryFee,
  onScheduleDelivery,
}) => {
  const { business, isAdmin } = useUser();
  const { push } = useRouter();
  const periodData = TIME_PERIODS.filter((item) =>
    business?.delivery_window?.includes(item.value)
  ).map((item) => item.name);

  const handleGoToDeliverSettings = () => {
    setSettingTab("delivery");
    push(DashboardRoutes.settings);
  };

  const [currentDateLocal, setCurrentDateLocal] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // const periodData = ["9:00 AM - 12:00 PM", "12:00 PM - 3:00 PM"];

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  useEffect(() => {
    const today = new Date();
    const day = today.getDate();
    const month = today.toLocaleDateString("en-US", { month: "short" });
    const year = today.getFullYear();
    const weekday = today.toLocaleDateString("en-US", { weekday: "short" });
    const suffix = (day: number) => {
      if (day > 3 && day < 21) return "th";
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };
    const formattedDate = `${weekday}, ${day}${suffix(day)} ${month}, ${year}`;
    setCurrentDateLocal(formattedDate);
  }, []);

  return (
    <div className="container mx-auto flex flex-col gap-3 max-h-[70vh] md:overflow-y-auto hide-scrollbar">
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-xs text-textColorGray500 font-normal">
            Delivery address
          </h2>
          <EditOutlinedIcon
            className="text-lg cursor-pointer"
            onClick={handleGoToDeliverSettings}
          />
        </div>
        <div className="text-sm text-textColor font-normal">
          <p>{business?.address}</p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md w-full p-4 flex sm:flex-col flex-row gap-4 sm:items-start sm:justify-start sm:h-auto">
        {/* Left section */}
        <div className="lg:flex-1 lg:w-28 flex flex-col gap-y-4">
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Order date
            </Typography>
            <p className="text-sm text-textColor font-normal">
              {currentDateLocal || "--"}
            </p>
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Delivery day
            </Typography>
            {scheduledWindow?.date ? (
              <p className="text-sm text-textColor font-normal">
                {scheduledWindow?.date || "--"}
              </p>
            ) : (
              <p className="text-sm text-textColor font-normal">
                {(business?.delivery_frequency || [])
                  .map(
                    (item) => `${item.charAt(0).toUpperCase() + item.slice(1)}`
                  )
                  .join(", ")}
              </p>
            )}
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Delivery window
            </Typography>
            {scheduledWindow?.deliveryWindow ? (
              <p className="text-sm text-nowrap text-textColor font-medium">
                {TIME_PERIODS.find(
                  (item: any) => item?.value === scheduledWindow?.deliveryWindow
                )?.name || "--"}
              </p>
            ) : (
              <>
                {periodData.map((item, index) => (
                  <p key={index} className="text-sm text-textColor font-normal">
                    {item}
                  </p>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Button section */}
        <div className="sm:-ml-2 lg:px-1 flex lg:items-center lg:justify-center">
          <button
            className="w-max h-fit p-2 bg-orange text-white rounded-lg text-xs"
            onClick={handleOpenModal}
          >
            Schedule Future Delivery
          </button>
        </div>

        <DeliveryDateModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onScheduleDelivery={onScheduleDelivery}
        />
      </div>

      <Box className="bg-white rounded-lg shadow-md p-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Total amount
            </Typography>
            <CashViewer
              className="text-sm font-normal"
              amount={totalAmount}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Amount paid
            </Typography>
            <CashViewer
              className="text-sm font-normal"
              amount={checkoutTotalPaidAmount || 0}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          </div>
          {isAdmin && (
            <div>
              <Typography className="text-xs text-textColorGray500 font-normal mb-1">
                Delivery fees
              </Typography>
              <CashViewer
                className="text-sm font-normal"
                amount={totalDeliveryFee || 0}
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
            </div>
          )}
          <div className="hidden sm:block">
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Amount to be paid
            </Typography>
            <CashViewer
              className="text-base font-semibold"
              amount={totalAmount - checkoutTotalPaidAmount}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          </div>
        </div>
        <div className="mt-3 sm:hidden">
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Amount to be paid
          </Typography>
          <CashViewer
            className="text-base font-semibold"
            amount={(totalAmount + totalDeliveryFee) - checkoutTotalPaidAmount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        </div>
      </Box>
      <div className="bg-white mb-1 rounded-lg shadow-md p-4">
        <PFButton
          loading={isLoadingPayment}
          disabled={isDisablePayment}
          className="bg-orange text-center w-full py-2 rounded-full text-white"
          onClick={() => handlePay()}
        >
          {totalAmount ? "Pay now" : "Complete"}
        </PFButton>
      </div>
    </div>
  );
};

export default PaymentCard;

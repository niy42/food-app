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
import { useAppSelector } from "@/redux/hooks";

export interface PaymentCardProps {
  handlePay: () => void;
  totalAmount: number;
  checkoutTotalPaidAmount: number;
  isLoadingPayment?: boolean;
  isDisablePayment?: boolean;
}

const PaymentCard: FC<PaymentCardProps> = ({
  handlePay,
  totalAmount,
  isLoadingPayment,
  checkoutTotalPaidAmount,
  isDisablePayment,
}) => {
  const { business } = useUser();
  const { push } = useRouter();
  const periodData = TIME_PERIODS.filter((item) =>
    business?.delivery_window?.includes(item.value)
  ).map((item) => item.name);
  console.log("periodData", periodData);
  console.log("business", business);

  const handleGoToDeliverSettings = () => {
    setSettingTab("delivery");
    push(DashboardRoutes.settings);
  };

  const [currentDateLocal, setCurrentDateLocal] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const currentDate = useAppSelector((state) => state.delivery?.currentDate);
  const meal = useAppSelector((state) => state?.user?.business?.delivery_window);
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
    <div className="container mx-auto flex flex-col gap-3 max-h-[70vh] overflow-y-auto hide-scrollbar">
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
      <div className="bg-white rounded-lg shadow-md p-4 flex gap-x-2">
        <div className="flex-[45%] flex flex-col gap-y-6">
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
            {/*<p className="text-sm text-textColor font-normal">
              {(business?.delivery_frequency || [])
                .map(
                  (item) => `${item.charAt(0).toUpperCase() + item.slice(1)}`
                )
                .join(", ")}
            </p>*/}
            <p className="text-sm text-textColor font-normal">
              {currentDate || "--"}
            </p>
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Delivery window
            </Typography>
            {/*{periodData.map((item, index) => (
              <p key={index} className="text-sm text-textColor font-normal">
                {item}
              </p>
            ))}*/}
            <p className="text-sm text-nowrap text-textColor font-medium">
              {meal || "--"}
            </p>
          </div>
        </div>
        <div className="relative flex-[55%] px-10 flex items-center justify-center">
          <button
            className="absolute top-1/2 -translate-y-1/2 w-max h-fit p-2 bg-orange text-white rounded-lg text-xs"
            onClick={handleOpenModal}
          >
            Schedule Future Delivery
          </button>
        </div>
        <DeliveryDateModal isOpen={isModalOpen} onClose={handleCloseModal} />
      </div>
      <Box className="bg-white rounded-lg shadow-md p-4 ">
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
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Delivery fees
            </Typography>
            <CashViewer
              className="text-sm font-normal"
              amount={0}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          </div>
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
            amount={totalAmount - checkoutTotalPaidAmount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        </div>
      </Box>
      <div className="bg-white rounded-lg shadow-md p-4">
        <PFButton
          loading={isLoadingPayment}
          disabled={isDisablePayment}
          className="bg-orange text-center w-full py-2 rounded-full text-white"
          onClick={() => handlePay()}
        >
          Pay now
        </PFButton>
      </div>
    </div>
  );
};

export default PaymentCard;

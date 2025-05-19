"use client";

import React, { FC } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, Typography } from "@mui/material";
import { CashViewer } from "@/components/CashViewer";
import useUser from "@/utils/useUser";
import { TIME_PERIODS } from "@/constants";
import { capitalizeFirstLetter } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { setSettingTab } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { PFButton } from "@/components/PFButton";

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

  const handleGoToDeliverSettings = () => {
    setSettingTab("delivery");
    push(DashboardRoutes.settings);
  };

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
      <div className="bg-white rounded-lg shadow-md p-4 flex flex-col gap-4">
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Order date
          </Typography>
          <p className="text-sm text-textColor font-normal"></p>
        </div>
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Delivery days
          </Typography>
          <p className="text-sm text-textColor font-normal">
            {(business?.delivery_frequency || [])
              .map((item: string) => `${capitalizeFirstLetter(item)}`)
              .join(", ")}
          </p>
        </div>
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Delivery window
          </Typography>
          {periodData.map((item) => (
            <>
              <p className="text-sm text-textColor font-normal">{item}</p>
            </>
          ))}
        </div>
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

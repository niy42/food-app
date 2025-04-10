"use client";

import { PFButton } from "@/components/PFButton";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Switch, Typography } from "@mui/material";
import React, { FC, useState } from "react";
import { PFModal } from "../PFModal";
import classNames from "classnames";
import { CashViewer } from "../CashViewer";

enum paymentMethodsEnum {
  card = "CARD",
  storeCredit = "STORE_CREDIT",
}

const PaymentMethodModal: FC<{
  onsubmit?: (event: paymentMethodsEnum) => void;
  onClose?: () => void;
  isVisible: boolean;
}> = ({ isVisible, onsubmit, onClose }) => {
  const [paymentType, setPaymentType] = useState<paymentMethodsEnum>(
    paymentMethodsEnum?.card
  );

  return (
    <PFModal
      isOpen={isVisible}
      onClose={() => onClose?.()}
      className="rounded-lg max-w-[480px]"
    >
      <div className="flex flex-col gap-y-3 px-5 py-3">
          <Typography className="text-2xl font-bold !font-cormorant m-0">
            Place order
          </Typography>
        <Typography className="mt-2 text-base text-[#667085]">
          You can review your team’s order before you proceed to order. Note, this is an irreversible action once an order is placed
        </Typography>
        <Typography className="mt-2 flex gap-2 text-[#667085]">
          <span>Are you sure you want to place</span> <b>#Order 00001?</b>
        </Typography>
        <div className="flex items-center gap-3 mt-2 text-[#667085]">
          <Typography>Total Order:</Typography>
          <CashViewer valueClassName="font-bold" amount={20000} />
        </div>
        <div className="flex flex-col gap-y-3">
          <PFMenuItem
            className="!p-0 h-full"
            onClick={() => setPaymentType(paymentMethodsEnum?.storeCredit)}
            menuItemClassName="flex flex-row items-start gap-x-4 h-full bg-[#F9FAFB] rounded-lg justify-between"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm text-textColorGray500 font-medium">
                  Pay with Store Credit (#20,000 available)
                </Typography>
              </div>
            }
            endItem={<Switch color="warning" />}
          />
          <PFMenuItem
            className="!p-0"
            onClick={() => setPaymentType(paymentMethodsEnum?.card)}
            menuItemClassName="flex flex-row items-start gap-x-4 h-full bg-[#F9FAFB] rounded-lg justify-between"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm text-textColorGray500 font-medium">
                  Pay with Bank/Card
                </Typography>
              </div>
            }
            endItem={
              <Typography
                className={classNames(
                  "w-5 h-5 rounded-full border border-solid border-otpBorder",
                  paymentType === paymentMethodsEnum?.card ? "bg-[#DC6803]" : ""
                )}
              />
            }
          />
        <div className="mt-5 flex items-center gap-3">
          <PFButton
            className="flex-1 bg-white text-black border border-solid border-otpBorder"
            onClick={onClose}
          >
            No, review order
          </PFButton>
          <PFButton
            className="flex-1"
            onClick={() => {
              onsubmit?.(paymentType);
            }}
          >
            Yes, place order
          </PFButton>
        </div>
        </div>
      </div>
    </PFModal>
  );
};

export default PaymentMethodModal;

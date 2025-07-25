/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { CircularProgress, Switch, Typography } from "@mui/material";
import React, { FC, useState } from "react";
import { PFModal } from "../PFModal";
import classNames from "classnames";
import { CashViewer } from "../CashViewer";
import { useToast } from "@/utils/useToast";
import { NAIRA } from "@/utils/constants";
import { formatAmount } from "@/utils/formatAmount";
import useUserStoreCredit from "@/utils/useUserStoreCredit";

export enum paymentMethodsEnum {
  card = "CARD",
  storeCredit = "STORE_CREDIT",
}

const PaymentMethodModal: FC<{
  onsubmit?: (event?: paymentMethodsEnum) => void;
  onClose?: () => void;
  amount: number;
  isVisible: boolean;
  orderId: number | string;
}> = ({ isVisible, amount = 0, onsubmit, onClose, orderId }) => {
  const [payWithStoreCredit, setPaWithStoreCredit] = useState(false);
  const [payWithCard, setPayWithCard] = useState(true);
  const { isLoading, storeCreditBalance } = useUserStoreCredit();

  const { errorToast } = useToast();
  const paymentType = () => {
    if (!payWithStoreCredit && !payWithCard) {
      errorToast("Please select a payment method");
      return;
    }
    if (payWithStoreCredit && !payWithCard) {
      return paymentMethodsEnum?.storeCredit;
    }
    if (!payWithStoreCredit && payWithCard) {
      return paymentMethodsEnum?.card;
    }
    if (payWithStoreCredit && payWithCard) {
      return paymentMethodsEnum?.storeCredit;
    }

    return paymentMethodsEnum?.card;
  };

  function calcAmount(): { storeCredit: number; balancePayment: number } {
    if ((storeCreditBalance?.balance || 0) <= 0) {
      return { storeCredit: 0, balancePayment: amount };
    }
    if ((storeCreditBalance?.balance || 0) >= amount) {
      return { storeCredit: amount, balancePayment: 0 };
    }
    if ((storeCreditBalance?.balance || 0) <= amount) {
      const balancePayment = amount - (storeCreditBalance?.balance || 0);
      return { storeCredit: storeCreditBalance?.balance || 0, balancePayment };
    }

    return {
      storeCredit: 0,
      balancePayment: amount,
    };
  }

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
        <Typography className="mt-2 text-base xs:text-sm text-[#667085]">
          You can review your team’s order before you proceed to order. Note,
          this is an irreversible action once an order is placed
        </Typography>
        <Typography className="mt-2 flex xs:text-sm gap-2 text-[#667085]">
          <span>Are you sure you want to place</span>{" "}
          <b>{`Order ${orderId}?`}</b>
        </Typography>
        <div className="flex xs:text-sm items-center gap-3 mt-2 text-[#667085]">
          <Typography className="!xs:text-sm">Total Order:</Typography>
          <CashViewer valueClassName="font-bold" amount={amount} />
        </div>
        <div className="flex flex-col gap-y-3">
          <PFMenuItem
            className="!p-0 h-full"
            menuItemClassName="flex flex-row items-start gap-x-4 h-full bg-[#F9FAFB] rounded-lg justify-between"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm xs:!text-xs text-textColorGray500 font-medium">
                  {`Pay with Store Credit ${
                    isLoading
                      ? "--"
                      : `(${NAIRA}${formatAmount(
                          storeCreditBalance?.balance || 0
                        )} available)`
                  }`}
                </Typography>
              </div>
            }
            endItem={
              isLoading ? (
                <CircularProgress className="text-[#DC6803]" size={24} />
              ) : (
                <Switch
                  color="warning"
                  checked={payWithStoreCredit}
                  disabled={
                    isLoading || (storeCreditBalance as any)?.balance < 1
                  }
                  onChange={() => {
                    setPaWithStoreCredit(!payWithStoreCredit);
                    setPayWithCard(payWithStoreCredit);
                  }}
                />
              )
            }
          />
          {payWithStoreCredit && (
            <PFMenuItem
              className="!p-0 h-full"
              menuItemClassName="flex flex-row items-start gap-x-4 h-full bg-[#F9FAFB] rounded-lg justify-between"
              centerItem={
                <div className="flex flex-col gap-y-2">
                  <Typography className="text-sm xs:!text-xs text-[#099b59] font-medium">
                    {`Store Credit: ${NAIRA}${formatAmount(
                      calcAmount().storeCredit
                    )} used`}
                  </Typography>
                  <Typography className="text-sm xs:!text-xs text-[#1973ef] font-medium">
                    {`Balance payment: ${NAIRA}${formatAmount(
                      calcAmount().balancePayment
                    )}`}
                  </Typography>
                </div>
              }
            />
          )}
          <PFMenuItem
            className="!p-0"
            onClick={() => {
              setPayWithCard(!payWithCard);
              if (!payWithCard) {
                setPaWithStoreCredit(!!payWithCard);
              }
            }}
            menuItemClassName="flex flex-row items-start gap-x-4 h-full bg-[#F9FAFB] rounded-lg justify-between"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm xs:!text-xs text-textColorGray500 font-medium">
                  {payWithStoreCredit
                    ? `Pay ${NAIRA}${formatAmount(
                        amount
                      )} with Bank Transfer / Card`
                    : "Pay with Bank/Card"}
                </Typography>
              </div>
            }
            endItem={
              <Typography
                className={classNames(
                  "w-5 h-5 rounded-full border border-solid border-otpBorder",
                  payWithCard ? "bg-[#DC6803]" : ""
                )}
              />
            }
          />
          <div className="mt-5 flex items-center gap-3">
            <PFButton
              className="flex-1 bg-white xs:text-xs w-max text-black border border-solid border-otpBorder"
              onClick={onClose}
            >
              No, review order
            </PFButton>
            <PFButton
              className="flex-1 w-max xs:text-xs"
              onClick={() => {
                if (!paymentType()) return;
                onsubmit?.(paymentType());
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

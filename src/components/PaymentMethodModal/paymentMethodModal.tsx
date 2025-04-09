"use client";

import { PFButton } from "@/components/PFButton";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import React, { FC, useState } from "react";
import { PFModal } from "../PFModal";
import classNames from "classnames";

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
        <div className="flex flex-col gap-y-2">
          <Typography className="text-2xl font-bold !font-cormorant m-0">
            Choose Payment Method
          </Typography>
        </div>
        <div className="flex flex-col gap-y-3">
          <PFMenuItem
            className="!p-0 h-full"
            onClick={() => setPaymentType(paymentMethodsEnum?.storeCredit)}
            menuItemClassName="flex flex-row items-start gap-x-4 h-full border border-solid border-otpBorder rounded-lg"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm text-textColorGray500 font-medium">
                  Pay with Store Credit (#20,000 available)
                </Typography>
              </div>
            }
            startItem={
              <Typography
                className={classNames(
                  "w-5 h-5 rounded-full border border-solid border-otpBorder",
                  paymentType === paymentMethodsEnum?.storeCredit
                    ? "bg-[#DC6803]"
                    : ""
                )}
              />
            }
          />
          <PFMenuItem
            className="!p-0"
            onClick={() => setPaymentType(paymentMethodsEnum?.card)}
            menuItemClassName="flex flex-row items-start gap-x-4 h-full border border-solid border-otpBorder rounded-lg"
            centerItem={
              <div className="flex flex-col gap-y-2">
                <Typography className="text-sm text-textColorGray500 font-medium">
                  Pay with Bank/Card
                </Typography>
              </div>
            }
            startItem={
              <Typography
                className={classNames(
                  "w-5 h-5 rounded-full border border-solid border-otpBorder",
                  paymentType === paymentMethodsEnum?.card ? "bg-[#DC6803]" : ""
                )}
              />
            }
          />
          <PFButton
            className="mt-5 w-full"
            onClick={() => {
              onsubmit?.(paymentType);
            }}
          >
            Continue
          </PFButton>
        </div>
      </div>
    </PFModal>
  );
};

export default PaymentMethodModal;

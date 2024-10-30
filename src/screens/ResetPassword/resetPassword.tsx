import { PFButton } from "@/components/PFButton";
import { PFCountDown } from "@/components/PFCountDown";
import { PFOtpInput } from "@/components/PFOtpInput";
import { Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";

export const ResetPassword = () => {
  const userEmail = "drew@mail.com";
  return (
    <div>
      <Typography className="font-cormorant text-4xl font-bold mb-4">
        Reset password
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500 mb-16">
        An OTP has been sent to the email you provided to reset your password.
        Enter OTP here.
      </Typography>
      <form className="mt-8 flex flex-col gap-y-4">
        <PFOtpInput />
        <PFCountDown
          duration={60}
          countDownClassName="text-left"
          resendClassName="text-right text-orange  font-jost"
          countdownText="left"
        />
        <PFButton className="mt-2 w-full text-base font-jost font-semibold">
          Continue
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href="#"
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};

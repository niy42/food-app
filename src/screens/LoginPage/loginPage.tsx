"use client";

import { Typography } from "@mui/material";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import {
  PFTextField,
  PFTextFieldProps,
} from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";

const LoginPage = () => {
  const { handleNavigation } = usePush();

  const textFieldProps: PFTextFieldProps = {
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-2">
        <Typography className="font-bold text-2xl !font-cormorant">
          Welcome back!
        </Typography>
        <Typography className="font-medium text-xs text-textColorGray500">
          We are glad to have you back
        </Typography>
      </div>
      <div className="flex flex-col gap-y-2 mt-3">
        <PFTextField placeholder="Company email address" {...textFieldProps} />
        <PFTextField placeholder="Enter password" type="password" {...textFieldProps} />
        <Link
          href={AuthRoutes.resetPassword}
          className="w-full text-right text-warning font-bold text-xs"
        >
          Forgot password?
        </Link>
        <PFButton
          className="w-full font-semibold mt-2"
          onClick={() => handleNavigation(DashboardRoutes.menu)}
        >
          Login
        </PFButton>
      </div>
      <div>
        <div className="flex flex-row gap-x-3 mt-5">
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
          <Typography className="text-textColorGray500 text-xs">OR</Typography>
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
        </div>
        <Typography className="mt-5 text-textColorGray500 w-full text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href={AuthRoutes.signup} className="text-warning font-bold text-sm">
            Create an account
          </Link>
        </Typography>
      </div>
    </div>
  );
};

export default LoginPage;

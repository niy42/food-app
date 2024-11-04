"use client";

import { Typography } from "@mui/material";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";

const LoginPage = () => {
  const { handleNavigation } = usePush();

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-2">
        <Typography className="font-bold text-4xl !font-cormorant">
          Welcome back!
        </Typography>
        <Typography className="font-medium text-sm text-textColorGray500">
          We are glad to have you back
        </Typography>
      </div>
      <div className="flex flex-col gap-y-2 mt-3">
        <PFTextField placeholder="Company email address" />
        <PFTextField placeholder="Enter password" type="password" />
        <Link
          href={AuthRoutes.resetPassword}
          className="w-full text-right text-warning font-bold"
        >
          Forgot password?
        </Link>
        <PFButton
          className="w-full font-semibold"
          onClick={() => handleNavigation(DashboardRoutes.menu)}
        >
          Login
        </PFButton>
      </div>
      <div>
        <div className="flex flex-row gap-x-3 mt-3">
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
          <Typography className="text-textColorGray500">OR</Typography>
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
        </div>
        <Typography className="mt-3 text-textColorGray500 w-full text-center">
          Don&apos;t have an account?{" "}
          <Link href={AuthRoutes.signup} className="text-warning font-bold">
            Create an account
          </Link>
        </Typography>
      </div>
    </div>
  );
};

export default LoginPage;

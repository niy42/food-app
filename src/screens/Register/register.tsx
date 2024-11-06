"use client";

import React from "react";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

export const Register = () => {
  const { handleNavigation } = usePush();
  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold">
        Create an account
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        Start ordering meals at your terms, it&apos;s that easy{" "}
      </Typography>
      <form className="mt-8 flex flex-col gap-y-4">
        <PFTextField
          className="rounded-full text-sm"
          placeholder="Company email address"
        />
        <PFTextField
          className="rounded-full text-sm"
          placeholder="Enter password"
          type="password"
        />
        <PFTextField
          className="rounded-full"
          placeholder="Confirm password"
          type="password"
        />
        <PFButton
          className="mt-2 w-full font-semibold"
          onClick={() => handleNavigation(AuthRoutes.verifyEmail)}
        >
          Create account
        </PFButton>
      </form>
      <div className="flex flex-row gap-x-2 w-full mt-5 relative items-center justify-center">
        <span className="w-full absolute top-[50%] left-0 border-t border-solid border-badgeBg" />
        <Typography className="text-textColorGray500 px-4 bg-white text-center z-10">
          OR
        </Typography>
      </div>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        Already have an account?{" "}
        <Link href={AuthRoutes.login} className="font-bold text-warning">
          Login
        </Link>
      </Typography>
    </div>
  );
};

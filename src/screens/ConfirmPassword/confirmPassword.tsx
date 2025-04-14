/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import React, { useState } from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { useSearchParams } from "next/navigation";
import { finalizePasswordReset } from "@/service/admin.auth.service";
import { useToast } from "@/utils/useToast";

const ConfirmPassword = () => {
  const { handleNavigation } = usePush();
    const { successToast, errorToast } = useToast();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const email = atob(searchParams.get("email") || "");
  const code = atob(searchParams.get("code") || "");

  const resetPassword = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        email,
        otp: code,
        password,
        confirmPassword,
      };
      await finalizePasswordReset(reqData);
      successToast("Password Reset!");
      handleNavigation(AuthRoutes.login);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-3">
        <Typography className="text-2xl !font-cormorant font-bold">
          Reset password
        </Typography>
        <Typography className="text-xs font-medium text-textColorGray500">
          Enter your new password and confirm to reset.
        </Typography>
      </div>
      <div className="flex flex-col gap-y-8 mt-6">
        <div className="flex flex-col gap-y-4">
          <PFTextField
            placeholder="Enter new password"
            type="password"
            value={password}
            onChange={(e: any) => setPassword(e.target.value)}
          />
          <PFTextField
            placeholder="Confirm password"
            type="password"
            value={confirmPassword}
            onChange={(e: any) => setConfirmPassword(e.target.value)}
          />
        </div>
        <PFButton
          className="w-full font-semibold"
          loading={isLoading}
          onClick={resetPassword}
        >
          Proceed
        </PFButton>
        <div className="flex flex-row items-center justify-between text-sm font-semibold">
          <Link
            href={`${AuthRoutes.verifyPasswordEmail}`}
            className="flex flex-row items-center justify-center"
          >
            <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPassword;

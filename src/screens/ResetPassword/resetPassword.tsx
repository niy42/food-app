/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { Typography } from "@mui/material";
import Link from "next/link";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useToast } from "@/utils/useToast";
import { initiatePasswordReset } from "@/service/admin.auth.service";
import { useState } from "react";
import { appendQueryParams } from "@/utils/utils";

const ResetPassword = () => {
  const { handleNavigation } = usePush();
  const { successToast, errorToast } = useToast();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await initiatePasswordReset(email);
      successToast("OTP sent to your email");
      handleNavigation(
        appendQueryParams(AuthRoutes.verifyPasswordEmail, { email })
      );
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setLoading(false);
  };
  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-3">
        <Typography className="text-2xl !font-cormorant font-bold">
          Reset password
        </Typography>
        <Typography className="text-xs font-medium text-textColorGray500">
          Forgot your password? No worries we can help you recover it, Provide
          the email you used to create the account.
        </Typography>
      </div>
      <div className="flex flex-col gap-y-8 mt-6">
        <PFTextField
          placeholder="Company email address"
          onChange={(e: any) => setEmail(e.target.value)}
        />
        <PFButton
          className="w-full font-semibold"
          onClick={onSubmit}
          loading={loading}
        >
          Proceed
        </PFButton>
        <div className="flex flex-row items-center justify-between text-sm font-medium">
          <Link
            href={AuthRoutes.login}
            className="flex flex-row items-center justify-center"
          >
            <KeyboardBackspaceIcon className="mr-2 text-sm font-medium" />
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

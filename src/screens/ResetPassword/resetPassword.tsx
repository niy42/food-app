"use client";

import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { Typography } from "@mui/material";
import Link from "next/link";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

const ResetPassword = () => {
  const { handleNavigation } = usePush();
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
        <PFTextField placeholder="Company email address" />
        <PFButton
          className="w-full font-semibold"
          onClick={() => handleNavigation(AuthRoutes.verifyPasswordEmail)}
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

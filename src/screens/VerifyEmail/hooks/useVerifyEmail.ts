/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { resendOtp, verifyEmail } from "@/service/admin.auth.service";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";

const useVerifyEmail = () => {
  const { successToast, errorToast } = useToast();
  const { handleNavigation } = usePush();
  const { setReduxUser } = useUser();

  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (code: string) => {
    setOtp(code);
  };

  const confirmOtp = async () => {
    setIsLoading(true);
    try {
      await verifyEmail({ otp });
      setReduxUser({ isEmailVerified: true });
      successToast("Account Verified!");
      handleNavigation(AuthRoutes.profileSetup);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const onResend = async () => {
    try {
      await resendOtp();
    } catch (error) {
      console.log(error);
    }
  };

  return {
    email,
    onChange,
    confirmOtp,
    isLoading,
    onResend,
  };
};

export default useVerifyEmail;

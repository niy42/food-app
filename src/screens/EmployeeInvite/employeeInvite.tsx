/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import EmployeeInviteSvg from "@/assets/svg/employeeInvite.svg";
import CompanyLogo from "@/assets/svg/companyLogo.svg";
import { Typography } from "@mui/material";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { useSearchParams } from "next/navigation";
import { verifyInvite } from "@/service/team.service";
import Image from "next/image";
import CircularProgress from "@mui/material/CircularProgress";
import { appendQueryParams } from "@/utils/utils";
import useUser from "@/utils/useUser";

const EmployeeInvite = () => {
  const { setReduxUserBusiness, setReduxUser } = useUser();
  const [tempBusiness, setTempBusiness] = useState<any>();
  const [tempUser, setTempUser] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const { handleNavigation } = usePush();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const handleNavigate = () => {
    const formattedLink = appendQueryParams(AuthRoutes.signup, {
      role: "employee",
      inviteToken: btoa(token),
      email: btoa(tempUser?.email),
    });
    handleNavigation(formattedLink);
  };

  const handleVerifyToken = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await verifyInvite(token);
      const { token: respToken, business, ...rest } = data;
      setReduxUserBusiness(business);
      setReduxUser(rest);
      setTempBusiness(business);
      setTempUser(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  }, [setReduxUser, setReduxUserBusiness, token]);

  useEffect(() => {
    handleVerifyToken();
  }, [token, handleVerifyToken]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-start mt-[30px]">
      <EmployeeInviteSvg className="h-[100px] w-[100px]" />
      <Typography className="text-xl !font-cormorant font-bold mt-5">
        Employee invite
      </Typography>
      <Typography className="mt-3 text-xs text-textColorGray500">
        You have been invited to enjoy great meals!
      </Typography>
      <div className="flex flex-row gap-x-3 my-5">
        {isLoading ? (
          <CircularProgress className="text-textColor" size={24} />
        ) : tempBusiness?.logoUrl ? (
          <Image
            src={tempBusiness?.logoUrl}
            alt="logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full"
          />
        ) : (
          <CompanyLogo className="h-8 w-8" />
        )}
        <Typography className="font-semibold text-textColorGray900">
          {!isLoading && tempBusiness?.name ? tempBusiness?.name : ""}
        </Typography>
      </div>
      <PFButton
        className="w-full"
        onClick={handleNavigate}
        disabled={isLoading}
      >
        Create account
      </PFButton>
    </div>
  );
};

export default EmployeeInvite;

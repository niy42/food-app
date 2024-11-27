"use client";

import React from "react";
import EmployeeInviteSvg from "@/assets/svg/employeeInvite.svg";
import CompanyLogo from "@/assets/svg/companyLogo.svg";
import { Typography } from "@mui/material";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

const EmployeeInvite = () => {
  const { handleNavigation } = usePush();
  const link = `${AuthRoutes.signup}?role=1`;

  const handleNavigate = () => {
    handleNavigation(link);
  };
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
        <CompanyLogo className="h-8 w-8" />
        <Typography className="font-semibold text-textColorGray900">
          Flipcoin
        </Typography>
      </div>
      <PFButton className="w-full" onClick={handleNavigate}>
        Create account
      </PFButton>
    </div>
  );
};

export default EmployeeInvite;

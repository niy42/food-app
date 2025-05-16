"use client";

import { PFButton } from "@/components/PFButton";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import { MultipleSelectInput } from "@/components/MultipleSelectInput";
import useInviteMembers from "./hooks/useInviteMembers";
import { UploadBtn } from "@/components/UploadBtn";

export const InviteMembers = () => {
  const { inviteNewTeamMembers, isLoading, onChange, handleSkip } =
    useInviteMembers();

  return (
    <div>
      <Box className="flex flex-row gap-x-4 items-center">
        <Typography className="!font-cormorant text-2xl font-bold">
          Invite team members
        </Typography>
        <UploadBtn onAfterUpload={handleSkip} />
      </Box>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2 mb-8">
        Everyone is always welcome to enjoy great meals.
      </Typography>
      <Box className="mt-14 sm:mt-5">
        <form className="mt-8 sm:mt-0 flex flex-col gap-y-4">
          <MultipleSelectInput
            placeholder={`Enter team member emails and separate by pressing ‘Enter key’`}
            className="rounded-xl max-h-[220px] overflow-y-auto hide-scrollbar text-sm"
            inputClassName="text-sm flex-wrap h-36"
            onChange={onChange}
          />
          <PFButton
            className="mt-2 w-full font-semibold"
            onClick={inviteNewTeamMembers}
            loading={isLoading}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Box className="w-full flex flex-row items-center justify-between">
        <Typography className="w-full text-left text-textColorGray500 mt-6 text-sm">
          <Link
            href={AuthRoutes.profileSetup}
            className="font-bold text-textColor flex gap-2 items-center"
          >
            <KeyboardBackspaceIcon className="text-sm" />
            <span>Back</span>
          </Link>
        </Typography>
        <button
          className="w-full text-right text-textColorGray500 mt-6 text-sm"
          onClick={handleSkip}
        >
          Skip
        </button>
      </Box>
    </div>
  );
};

"use client";

import React from "react";
import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import useRegister from "./hooks/useRegister";
import { BDTextField } from "@/components/FormFields/BDTextField";
import { RegisterPasswordField } from "@/components/RegisterPasswordField";
import GoogleLogo from "@/assets/svg/google.svg";

export const Register = () => {
  const {
    formInstance,
    onSubmit,
    isLoading,
    role,
    invitedEmail,
    handleGoogleLogin,
  } = useRegister();
  const { handleSubmit, control, setValue, clearErrors } = formInstance;

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold">
        Create an account
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        Start ordering meals at your terms. It&apos;s that easy 🥘
      </Typography>
      <form
        className="mt-8 flex flex-col gap-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <BDTextField
          name="email"
          control={control}
          className="rounded-full text-sm"
          placeholder={
            role && role === "employee"
              ? "Employee email address"
              : "Company email address"
          }
          value={invitedEmail}
        />
        {/* <BDTextField
          name="password"
          control={control}
          className="rounded-full text-sm"
          placeholder="Enter password"
          type="password"
        />
        <BDTextField
          name="confirmPassword"
          control={control}
          className="rounded-full"
          placeholder="Confirm password"
          type="password"
        /> */}
        <RegisterPasswordField
          control={control}
          setValue={setValue}
          clearErrors={clearErrors}
        />

        <PFButton
          className="mt-2 w-full font-semibold"
          type="submit"
          loading={isLoading}
        >
          Create account
        </PFButton>
      </form>
      <div className="sm:hidden flex flex-row gap-x-2 w-full mt-5 relative items-center justify-center">
        <span className="w-full absolute top-[50%] left-0 border-t border-solid border-badgeBg" />
        <Typography className="text-textColorGray500 px-4 bg-white text-center z-10">
          OR
        </Typography>
      </div>
      <button
        className="mt-5 flex flex-row items-center justify-center w-full gap-x-2 border border-solid border-textColorGray500 rounded-lg py-2 px-3"
        onClick={handleGoogleLogin}
      >
        <GoogleLogo />
        <Typography className="!text-xs text-textSecondaryGrey">
          Sign Up with Google
        </Typography>
      </button>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        Already have an account?{" "}
        <Link href={AuthRoutes.login} className="font-bold text-warning">
          Login
        </Link>
      </Typography>
    </div>
  );
};

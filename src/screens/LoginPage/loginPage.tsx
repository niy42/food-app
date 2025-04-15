"use client";

import { Typography } from "@mui/material";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import useLoginPage from "./hooks/useLoginPage";
import { BDTextField } from "@/components/FormFields/BDTextField";
import GoogleLogo from "@/assets/svg/google.svg";


const LoginPage = () => {
  const { formInstance, onSubmit, isLoading, isEmployee, handleGoogleLogin } =
    useLoginPage();
  const { handleSubmit, control } = formInstance;

  const textFieldProps: PFTextFieldProps = {
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-2">
        <Typography className="font-bold text-2xl !font-cormorant">
          Welcome back!
        </Typography>
        <Typography className="font-medium text-xs text-textColorGray500">
          We are glad to have you back
        </Typography>
      </div>
      <form
        className="flex flex-col gap-y-2 mt-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        <BDTextField
          name="email"
          control={control}
          placeholder={isEmployee ? "Email address" : "Company email address"}
          {...textFieldProps}
        />
        <BDTextField
          name="password"
          control={control}
          placeholder="Enter password"
          type="password"
          {...textFieldProps}
        />
        <Link
          href={AuthRoutes.resetPassword}
          className="w-full text-right text-warning font-bold text-xs"
        >
          Forgot password?
        </Link>
        <PFButton
          className="w-full font-semibold mt-2"
          type="submit"
          loading={isLoading}
        >
          Login
        </PFButton>
      </form>
      <div>
        <div className="flex flex-row gap-x-3 mt-5">
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
          <Typography className="text-textColorGray500 text-xs">OR</Typography>
          <div className="flex-1 border-t border-solid border-otpBorder my-[2%]" />
        </div>
        <button
          className="mt-5 flex flex-row items-center justify-center w-full gap-x-2 border border-solid border-textColorGray500 rounded-lg py-2 px-3"
          onClick={handleGoogleLogin}
        >
          <GoogleLogo />
          <Typography className="!text-xs text-textSecondaryGrey">
            Sign In with Google
          </Typography>
        </button>
        <Typography className="mt-5 text-textColorGray500 w-full text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link
            href={AuthRoutes.signup}
            className="text-warning font-bold text-sm"
          >
            Create an account
          </Link>
        </Typography>
      </div>
    </div>
  );
};

export default LoginPage;

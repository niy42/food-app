"use client";

import React, { FC, ReactNode } from "react";
import LayoutImage from "@/assets/image/layoutImage.jpg";
import LogoIcon from "@/assets/svg/pf-logo.svg";
import Image from "next/image";

export interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-row gap-x-[20px] p-5 h-screen">
      <div className="basis-[45%] h-full rounded-3xl bg-white p-[40px] flex flex-col gap-y-[30px] min-w-[370px]">
        <LogoIcon className="w-[169px] h-[56px]" />
        {children}
      </div>
      <div className="basis-[55%]">
        <Image
          src={LayoutImage}
          alt="layout-image"
          objectFit="cover"
          objectPosition="center"
          className="w-full h-full object-cover rounded-3xl"
        />
      </div>
    </div>
  );
};

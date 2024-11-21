"use client";

import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import Link from "next/link";
import React from "react";
import DP from "@/assets/image/dp.jpg";
import Image from "next/image";
import AddIcon from "@mui/icons-material/Add";
import useDashboardMenu from "./hooks/useDashboardMenu";

const DashboardMenu = () => {
  const { business } = useDashboardMenu();
  return (
    <div className="flex flex-row gap-x-6">
      <div className="basis-[70%] flex flex-col justify-start gap-y-3 h-[calc(100vh-160px)] overflow-y-auto hide-scrollbar">
        <Typography className="text-xl !font-cormorant font-bold">
          Team&apos;s favourites
        </Typography>
        <div className="h-full flex flex-col gap-y-[18px]">
          <div className="flex flex-row justify-between gap-[18px]">
            <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
            <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
            <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
          </div>
          <div className="flex flex-col gap-y-3">
            <div className="flex flex-row items-center justify-between">
              <Typography className="text-xl !font-cormorant font-bold">
                {business?.name}
              </Typography>
              <button className="flex flex-row gap-x-1 items-center justify-center !bg-pfOrange h-6 text-textColor py-[5px] px-3 rounded-full text-xs">
                <AddIcon className="text-xs" /> Add to menu
              </button>
            </div>
            <div className="flex flex-row justify-between gap-[18px] flex-wrap">
              <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
              <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
              <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="basis-[30%] flex flex-col justify-start gap-y-4 h-full">
        <div className="flex flex-row items-center justify-between">
          <Typography className="text-xl !font-cormorant font-bold">
            Team members (0)
          </Typography>
          <Link
            href="#"
            className="font-semibold text-orange underline text-xs"
          >
            View all
          </Link>
        </div>
        <div className="flex flex-col gap-y-4 h-[calc(100vh-196px)] overflow-y-auto bg-white rounded-2xl p-4 hide-scrollbar">
          {Array(6)
            .fill(null)
            .map((_, index) => (
              <PFMenuItem
                className="p-0"
                menuItemClassName="flex flex-row gap-x-3 p-0"
                key={index}
                startItem={
                  <Image src={DP} alt="dp" className="w-9 h-9 rounded-full" />
                }
                centerItem={
                  <div className="flex flex-col gap-y-1">
                    <Typography className="font-medium">
                      Fatima Odili
                    </Typography>
                    <Typography className="text-textColorGray500 text-xs">
                      2 dishes
                    </Typography>
                  </div>
                }
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardMenu;

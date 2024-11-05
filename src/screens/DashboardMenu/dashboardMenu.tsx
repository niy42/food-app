"use client";

import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import Link from "next/link";
import React from "react";
import DP from "@/assets/image/dp.jpg";
import Image from "next/image";

const DashboardMenu = () => {
  return (
    <div className="flex flex-row gap-x-6">
      <div className="basis-[70%] flex flex-col gap-y-6 h-[calc(100vh-160px)] overflow-y-auto hide-scrollbar">
        <Typography className="text-lg !font-cormorant font-bold">
          Team&apos;s favourites
        </Typography>
        <div className="h-full flex flex-col gap-y-[18px]">
          <div className="flex flex-row gap-[18px]">
            <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
            <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
            <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
          </div>
          <div className="flex flex-col gap-y-3">
            <div className="flex flex-row items-center justify-between">
              <Typography className="text-lg !font-cormorant font-bold">
                FlipCoin&apos;s pantry
              </Typography>
              <button className="!bg-pfOrange text-textColor py-[5px] px-4 rounded-full text-sm">
                + Add to menu
              </button>
            </div>
            <div className="flex flex-row gap-[18px] flex-wrap">
              <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
              <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
              <PFMealDetailsCard containerClassName="w-[31%] h-[300px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="basis-[30%] flex flex-col gap-y-4 h-full">
        <div className="flex flex-row items-center justify-between">
          <Typography className="!font-cormorant font-bold">
            Team members (0)
          </Typography>
          <Link href="#" className="font-semibold text-orange underline">
            View all
          </Link>
        </div>
        <div className="flex flex-col gap-y-4 h-[calc(100vh-196px)] overflow-y-auto bg-white rounded-2xl p-4 hide-scrollbar">
          {Array(6)
            .fill(null)
            .map((_, index) => (
              <PFMenuItem
                menuItemClassName="flex flex-row gap-x-3 p-0"
                key={index}
                startItem={<Image src={DP} alt="dp" className="w-16 h-16 rounded-full" />}
                centerItem={
                  <div className="flex flex-col gap-y-1">
                    <Typography className="text-xl font-medium">
                      Fatima Odili
                    </Typography>
                    <Typography className="text-textColorGray500">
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

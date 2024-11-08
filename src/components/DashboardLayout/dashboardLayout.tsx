"use client";

import React, { FC, ReactNode } from "react";
import Logo from "@/assets/image/dashboard-logo.png";
import Image from "next/image";
import { TabBar } from "../TabBar";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { Box } from "@mui/material";
import { PFBadge } from "../PFBadge/pfBadge";
import { Typography } from "@mui/material";
import { useDashboardLayout } from "./hooks/useDashboardLayout";
import Menu from "@/assets/svg/menu.svg";
import Orders from "@/assets/svg/shopping-cart-grey.svg";
import Team from "@/assets/svg/team.svg";
import Checkout from "@/assets/svg/checkout-grey.svg";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import SettingsOutlinedIcon from "@/assets/svg/settings.svg";
import DashboardSearch from "../DashboardSearch/dashboardSearch";
import { PFTextField } from "../PFTextField/pfTextField";
import CancelIcon from "@/assets/svg/x-cancel.svg";

export interface DashboardLayoutProps {
  children: ReactNode;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface TabValueProps {
  name: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  component?: React.ReactNode;
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
  const {
    isSearchOpen,
    // openSearch,
    closeSearch,
    value,
    handleChange,
    toggleSearch,
  } = useDashboardLayout();

  const defaultTabOptions: TabValueProps[] = [
    {
      name: "menu",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Menu{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            8
          </PFBadge>
        </Typography>
      ),
      icon: <Menu className="h-3 w-3" />,
    },
    {
      name: "orders",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Orders{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            8
          </PFBadge>
        </Typography>
      ),
      icon: <Orders className="h-3 w-3" />,
    },
    {
      name: "team",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Teams{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            20
          </PFBadge>
        </Typography>
      ),
      icon: <Team className="h-3 w-3" />,
    },
    {
      name: "checkout",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Checkout{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            10
          </PFBadge>
        </Typography>
      ),
      icon: <Checkout className="h-3 w-3" />,
    },
  ];

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{}}>{children}</Box>}
      </div>
    );
  }

  return (
    <>
      <div className="py-10 px-[60px] flex flex-col gap-y-8 h-screen">
        <div className="flex flex-row justify-between">
          <div className="w-[125px] h-10">
            <Image
              src={Logo}
              alt="dashboard-logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className={`min-w-[525px] ${
              isSearchOpen && "z-[9999] flex items-end"
            }`}
          >
            {isSearchOpen ? (
              <PFTextField
                className="flex-1 w-full h-full bg-white rounded-full"
                isSearch
                inputClasses="z-[9999] !border-0 rounded-full !border-none"
                endIcon={<CancelIcon />}
              />
            ) : (
              <TabBar
                tabOptions={defaultTabOptions}
                value={value}
                handleChange={handleChange}
              />
            )}
          </div>
          <div className="flex flex-row gap-x-2">
            <button
              className={`w-11 h-11 rounded-full bg-white flex items-center justify-center ${
                isSearchOpen && "z-[9999]"
              }`}
              onClick={toggleSearch}
            >
              {isSearchOpen ? (
                <CancelIcon className="w-4 h-4" />
              ) : (
                <SearchIcon />
              )}
            </button>
            <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
              <SettingsOutlinedIcon />
            </button>
            <button className="w-11 h-11 text-sm rounded-full bg-white flex items-center justify-center">
              <LogoutOutlinedIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div>
          {" "}
          {defaultTabOptions.map((item, index) => (
            <CustomTabPanel value={value} index={index} key={item.name}>
              {children}
            </CustomTabPanel>
          ))}
        </div>
      </div>
      <DashboardSearch isOpen={isSearchOpen} onClose={closeSearch} />
    </>
  );
};

export default DashboardLayout;

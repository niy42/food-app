"use client";

import React, { FC, ReactNode } from "react";
import Logo from "@/assets/image/dashboard-logo.png";
import Image from "next/image";
import { TabBar } from "../TabBar";
import SearchIcon from "@mui/icons-material/Search";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { Box } from "@mui/material";
import { PFBadge } from "../PFBadge/pfBadge";
import { Typography } from "@mui/material";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import { usePush } from "@/utils/usePush";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useDashboardLayout } from "./hooks/useDashboardLayout";
import { PFModal } from "../PFModal";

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
  const { isSearchOpen, openSearch, closeSearch } = useDashboardLayout();
  const [value, setValue] = React.useState(0);
  const { handleNavigation } = usePush();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    if (newValue === 0) {
      handleNavigation(DashboardRoutes.menu);
    } else if (newValue === 1) {
      handleNavigation(DashboardRoutes.orders);
    } else if (newValue === 2) {
      handleNavigation(DashboardRoutes.teams);
    } else {
      handleNavigation(DashboardRoutes.checkout);
    }
  };

  const defaultTabOptions: TabValueProps[] = [
    {
      name: "menu",
      value: (
        <Typography className="text-sm flex flex-row gap-x-2 items-center justify-center">
          Menu{" "}
          <PFBadge className="bg-badgeBg text-sm py-[2px] px-2 rounded-2xl">
            8
          </PFBadge>
        </Typography>
      ),
      icon: <RadioButtonUncheckedIcon className="h-6 w-6" />,
    },
    {
      name: "orders",
      value: (
        <Typography className="text-sm flex flex-row gap-x-2 items-center justify-center">
          Orders{" "}
          <PFBadge className="bg-badgeBg text-sm py-[2px] px-2 rounded-2xl">
            8
          </PFBadge>
        </Typography>
      ),
      icon: <ShoppingCartOutlinedIcon className="h-6 w-6" />,
    },
    {
      name: "team",
      value: (
        <Typography className="text-sm flex flex-row gap-x-2 items-center justify-center">
          Teams{" "}
          <PFBadge className="bg-badgeBg text-sm py-[2px] px-2 rounded-2xl">
            20
          </PFBadge>
        </Typography>
      ),
      icon: <PeopleAltOutlinedIcon className="h-6 w-6" />,
    },
    {
      name: "checkout",
      value: (
        <Typography className="text-sm flex flex-row gap-x-2 items-center justify-center">
          Checkout{" "}
          <PFBadge className="bg-badgeBg text-sm py-[2px] px-2 rounded-2xl">
            10
          </PFBadge>
        </Typography>
      ),
      icon: <CreditCardOutlinedIcon className="h-6 w-6" />,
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
          <div className="">
            <TabBar
              tabOptions={defaultTabOptions}
              value={value}
              handleChange={handleChange}
            />
          </div>
          <div className="flex flex-row gap-x-2">
            <button
              className="w-11 h-11 rounded-full bg-white"
              onClick={openSearch}
            >
              <SearchIcon />
            </button>
            <button className="w-11 h-11 rounded-full bg-white">
              <SettingsOutlinedIcon />
            </button>
            <button className="w-11 h-11 rounded-full bg-white">
              <LogoutOutlinedIcon />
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
      <PFModal isOpen={isSearchOpen} onClose={closeSearch}>
        <div>Search Modal</div>
      </PFModal>
    </>
  );
};

export default DashboardLayout;

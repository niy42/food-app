"use client";

import React, { FC, ReactNode } from "react";
import Logo from "@/assets/image/dashboard-logo.png";
import Image from "next/image";
import { TabBar } from "../TabBar";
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
import DashboardMenu from "@/screens/DashboardMenu/dashboardMenu";
import DashboardTeams from "@/screens/DashboardTeams/dashboardTeams";
import OrderPage from "@/screens/OrderPage/orderPage";
import CheckOutPage from "@/screens/CheckOutPage/checkOutPage";
import { PFTextField } from "../PFTextField/pfTextField";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import CancelLightIcon from "@/assets/svg/cancel-light.svg";
import LogoutIcon from "@/assets/svg/log-out.svg";
import BizLogo from "@/assets/svg/companyLogo.svg";
import styles from "./dashboardLayout.module.css";
import classNames from "classnames";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { Provider } from "react-redux";
import { persistor, store } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { PFToast } from "../PFToast";
import { PFDropdown } from "../PFDropdown";
import { getRole } from "@/utils/utils";
import { USERS_LOGOUT_OPTIONS } from "./dashboard.layout.constant";

export interface DashboardLayoutProps {
  children: ReactNode;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number | boolean;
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
    closeSearch,
    value,
    handleChange,
    toggleSearch,
    pathname,
    gotoSettings,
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
      component: <DashboardMenu />,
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
      component: <OrderPage />,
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
      component: <DashboardTeams />,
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
      component: <CheckOutPage />,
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
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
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
              className={`min-w-[400px] ${
                isSearchOpen && "z-[9999] flex items-start"
              }`}
            >
              {isSearchOpen ? (
                <PFTextField
                  className={classNames(
                    "flex-1 w-full h-11 bg-white rounded-full",
                    styles.searchText
                  )}
                  inputClasses="z-[9999] h-11"
                  isSearch
                  endIcon={<CancelIcon className="font-light" />}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "100% !important",
                    },
                  }}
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
                  <CancelLightIcon className="w-4 h-4" />
                ) : (
                  <SearchIcon />
                )}
              </button>
              <button
                className={`w-11 h-11 rounded-full ${
                  pathname.includes(DashboardRoutes.settings)
                    ? "bg-pfOrange"
                    : "bg-white"
                } flex items-center justify-center`}
                onClick={gotoSettings}
              >
                <SettingsOutlinedIcon />
              </button>
              {getRole() === "admin" ? (
                <button className="w-11 h-11 text-sm rounded-full bg-white flex items-center justify-center">
                  <LogoutIcon className="w-4 h-4" />
                </button>
              ) : (
                <PFDropdown
                  triggerComponent={<BizLogo className="h-11 w-11" />}
                  options={USERS_LOGOUT_OPTIONS}
                  itemClassName="!p-1 !py-2"
                />
              )}
            </div>
          </div>
          <div>
            {" "}
            {pathname.includes("/dashboard") &&
              !pathname.includes(DashboardRoutes.settings) &&
              defaultTabOptions.map((item, index) => (
                <CustomTabPanel value={value} index={index} key={item.name}>
                  {item.component}
                </CustomTabPanel>
              ))}
            {pathname.includes(DashboardRoutes.settings) && children}
          </div>
        </div>
        <DashboardSearch isOpen={isSearchOpen} onClose={closeSearch} />
        <PFToast />
      </PersistGate>
    </Provider>
  );
};

export default DashboardLayout;

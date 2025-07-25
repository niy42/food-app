/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import React, { ReactNode } from "react";
import { TabBar } from "../TabBar";
import { PFDropdown } from "../PFDropdown";
import {
  Badge,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Paper,
  Typography,
} from "@mui/material";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import CancelLightIcon from "@/assets/svg/cancel-light.svg";
import LogoutIcon from "@/assets/svg/log-out.svg";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import Menu from "@/assets/svg/menu.svg";
import Orders from "@/assets/svg/shopping-cart-grey.svg";
import Team from "@/assets/svg/team.svg";
import Pantry from "@/assets/svg/bowl-food.svg";
import Checkout from "@/assets/svg/checkout-grey.svg";
import Logo from "@/assets/image/dashboard-logo.png";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import SettingsOutlinedIcon from "@/assets/svg/settings.svg";
import NotificationIcon from "@/assets/svg/bell.svg";
import styles from "./dashboardLayout.module.css";
import classNames from "classnames";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useDashboardLayout } from "./hooks/useDashboardLayout";
import useUser from "@/utils/useUser";
import { PFBadge } from "../PFBadge/pfBadge";
import DashboardMenu from "@/screens/DashboardMenu/dashboardMenu";
import DashboardTeams from "@/screens/DashboardTeams/dashboardTeams";
import OrderPage from "@/screens/OrderPage/orderPage";
import DashboardSearch from "../DashboardSearch/dashboardSearch";
import Link from "next/link";
import DynamicCheckout from "@/screens/CheckOutPage/dynamicCheckout";
import { BDTextField } from "../FormFields/BDTextField";
import DashboardPantry from "@/screens/DashboardPantry/dashboardPantry";
import NotificationModal from "../NotificationModal/notificationModal";
import useServerEvent from "@/utils/useServerEvent";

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
  isAdminOnly: boolean;
}

const Layout = ({ children }: { children: ReactNode }) => {
  const {
    value,
    handleChange,
    toggleSearch,
    pathname,
    gotoSettings,
    isSearchOpen,
    closeSearch,
    logoutUser,
    userPantry,
    teamMember,
    userOrder,
    userCheckout,
    formInstance,
    searchResults,
    isNotificationOpen,
    openNotification,
    closeNotification,
  } = useDashboardLayout();
  const { control, watch } = formInstance;

  const { isAdmin, business } = useUser();

  const { data: newNotification } = useServerEvent("newNotification");

  const USERS_LOGOUT_OPTIONS = [
    {
      name: "business",
      value: "business",
      component: (
        <Typography className="flex flex-row items-center gap-x-1 text-xs">
          {business?.logoUrl ? (
            <Image
              src={business?.logoUrl || ""}
              className="h-5 w-5 rounded-full"
              height={20}
              width={20}
              alt="business-logo"
            />
          ) : (
            <BizLogo className="h-5 w-5" />
          )}

          {business?.name}
        </Typography>
      ),
    },
    {
      name: "logout",
      value: "logout",
      component: (
        <Typography
          className="flex flex-row items-center gap-x-1 text-xs"
          onClick={() => logoutUser("employee")}
        >
          <LogoutIcon className="h-5 w-5" />
          Logout
        </Typography>
      ),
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

  const defaultTabOptions: TabValueProps[] = [
    {
      name: "Menu",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Menu{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl sm:hidden">
            {userPantry || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Menu className="h-3 w-3" />,
      component: <DashboardMenu />,
      isAdminOnly: false,
    },
    {
      name: "Orders",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Orders{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userOrder}
          </PFBadge>
        </Typography>
      ),
      icon: <Orders className="h-3 w-3" />,
      component: <OrderPage />,
      isAdminOnly: false,
    },
    {
      name: "Team",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Teams{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {teamMember}
          </PFBadge>
        </Typography>
      ),
      icon: <Team className="h-3 w-3" />,
      component: <DashboardTeams />,
      isAdminOnly: true,
    },
    {
      name: "Pantry",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Pantry{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userPantry || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Pantry className="h-3 w-3 text-textColor" />,
      component: <DashboardPantry />,
      isAdminOnly: true,
    },
    {
      name: "Checkout",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Checkout{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userCheckout}
          </PFBadge>
        </Typography>
      ),
      icon: <Checkout className="h-3 w-3" />,
      component: <DynamicCheckout />,
      isAdminOnly: false,
    },
  ];

  const tabOptions = isAdmin
    ? defaultTabOptions
    : defaultTabOptions.filter((item) => !item.isAdminOnly);

  const onSelect = (value: any) => {
    if (value === "logout") {
      logoutUser();
    }
  };

  return (
    <>
      <div className="py-10 sm:py-4 px-[15px] sm:px-2 h-[calc(100vh-60px)] flex flex-col gap-y-8 md:min-h-screen sm:w-[100vw-32px] overflow-hidden">
        <div className="flex flex-row justify-between sm:hidden">
          <div className="w-[125px] h-10">
            <Link href={DashboardRoutes.root}>
              <Image
                src={Logo}
                alt="dashboard-logo"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
          <div
            className={`min-w-[400px] ${
              isSearchOpen && "z-[9999] flex items-start"
            }`}
          >
            {isSearchOpen ? (
              <BDTextField
                name="search"
                className={classNames(
                  "flex-1 w-full h-11 bg-white rounded-full",
                  styles.searchText
                )}
                control={control}
                placeholder="Search pantry or team members"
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
                tabOptions={tabOptions}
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
            <Badge
              onClick={openNotification}
              color="primary"
              variant="dot"
              invisible={!!newNotification?.id}
              className="w-11 h-11 rounded-full bg-white flex items-center justify-center"
            >
              <NotificationIcon />
            </Badge>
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
            {isAdmin ? (
              <button
                className="w-11 h-11 text-sm rounded-full bg-white flex items-center justify-center"
                onClick={() => logoutUser()}
              >
                <LogoutIcon className="w-4 h-4" />
              </button>
            ) : (
              <PFDropdown
                triggerComponent={
                  business?.logoUrl ? (
                    <Image
                      src={business?.logoUrl || ""}
                      className="h-11 w-11 rounded-full"
                      height={44}
                      width={44}
                      alt="business-logo"
                    />
                  ) : (
                    <BizLogo className="h-11 w-11 rounded-full flex items-center justify-center bg-white p-3" />
                  )
                }
                options={USERS_LOGOUT_OPTIONS}
                itemClassName="!p-1 !py-2"
                onSelect={onSelect}
              />
            )}
          </div>
        </div>
        <div>
          {pathname.includes("/dashboard") &&
            !pathname.includes(DashboardRoutes.settings) &&
            !pathname.includes(DashboardRoutes.teams) &&
            !pathname.includes(DashboardRoutes.orderDetails) &&
            !pathname.includes(DashboardRoutes.backtoPantry) &&
            tabOptions.map((item, index) => (
              <CustomTabPanel value={value} index={index} key={item.name}>
                {item.component}
              </CustomTabPanel>
            ))}
          {pathname.includes(DashboardRoutes.orderDetails) && children}
          {pathname.includes(DashboardRoutes.teams) && children}
          {pathname.includes(DashboardRoutes.settings) && children}
          {pathname.includes(DashboardRoutes.backtoPantry) && children}
        </div>
        {pathname !== DashboardRoutes.settings && (
          <Paper
            className="hidden sm:block bg-transparent border-t-4 border-t-gray-200"
            sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
            elevation={0}
          >
            <BottomNavigation
              className="bg-background shadow-lg rounded-lg"
              showLabels
              value={value}
              onChange={handleChange}
              sx={{
                minWidth: 0,
                paddingRight: { xs: 4 },
                paddingLeft: { xs: 3 },
              }}
            >
              {tabOptions.map((item, index) => (
                <BottomNavigationAction
                  icon={item.icon}
                  label={item.name}
                  key={index}
                  sx={{
                    "& svg": {
                      height: "20px !important",
                      width: { xs: "46px !important", sm: "48px !important" },
                    },
                    "span.MuiBottomNavigationAction-label": {
                      fontSize: {
                        xs: "12px !important",
                        sm: "16px !important",
                      },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: { xs: "1px !important", sm: "4px !important" },
                    },
                    "&.Mui-selected": {
                      color: "#2e0352",
                      "& svg": {
                        borderRadius: "20px",
                        display: "inline-block",
                        backgroundColor: "#f8c189 !important",
                        paddingLeft: "16px",
                        paddingRight: "16px",
                      },
                    },
                  }}
                />
              ))}
            </BottomNavigation>
          </Paper>
        )}
      </div>
      <DashboardSearch
        isOpen={isSearchOpen}
        searchValue={watch("search")}
        onClose={closeSearch}
        searchResults={searchResults}
      />
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={closeNotification}
      />
    </>
  );
};

export default Layout;

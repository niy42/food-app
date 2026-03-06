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
import { useRouter } from "next/navigation";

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
  link?: string;
}

const Layout = ({ children }: { children: ReactNode }) => {
  const {
    value,
    setValue,
    toggleSearch,
    pathname,
    gotoSettings,
    isSearchOpen,
    closeSearch,
    logoutUser,
    formInstance,
    searchResults,
    isNotificationOpen,
    openNotification,
    closeNotification,
    reduxDashboardData,
  } = useDashboardLayout();
  const { control, watch } = formInstance;

  const { isAdmin, business } = useUser();
  const router = useRouter();

  const { data: newNotification } = useServerEvent("newNotification");

  const totalTeamMembers =
    reduxDashboardData?.teamGroup?.groups?.reduce(
      (sum: number, group: any) => sum + group.members.length,
      0
    ) + reduxDashboardData?.teamGroup?.unverified?.length;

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
            {isAdmin
              ? reduxDashboardData?.businessPantry?.length
              : reduxDashboardData?.userPantry?.length || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Menu className="h-3 w-3" />,
      component: <DashboardMenu />,
      link: DashboardRoutes.menu,
      isAdminOnly: false,
    },
    {
      name: "Orders",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Orders{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {reduxDashboardData?.orders?.pagination?.total || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Orders className="h-3 w-3" />,
      component: <OrderPage />,
      link: DashboardRoutes.orders,
      isAdminOnly: false,
    },
    {
      name: "Team",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Teams{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {totalTeamMembers || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Team className="h-3 w-3" />,
      component: <DashboardTeams />,
      link: DashboardRoutes.teams,
      isAdminOnly: true,
    },
    {
      name: "Pantry",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Pantry{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {isAdmin
              ? reduxDashboardData?.businessPantry?.length
              : reduxDashboardData?.userPantry?.length || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Pantry className="h-3 w-3 text-textColor" />,
      component: <DashboardPantry />,
      link: DashboardRoutes.dashboardPantry,
      isAdminOnly: true,
    },
    {
      name: "Checkout",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Checkout{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {reduxDashboardData?.checkout?.length || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Checkout className="h-3 w-3" />,
      component: <DynamicCheckout />,
      link: DashboardRoutes.checkout,
      isAdminOnly: false,
    },
  ];

  const tabOptions = isAdmin
    ? defaultTabOptions
    : defaultTabOptions.filter((item) => !item.isAdminOnly);

  const handleChange = (
    event: React.SyntheticEvent | null,
    newValue: number
  ) => {
    // event?.preventDefault();
    router.push(tabOptions[newValue].link || DashboardRoutes.menu);
    setValue(newValue);
  };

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
            <Link href={DashboardRoutes.menu}>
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
                endIcon={
                  <button onClick={closeSearch}>
                    <CancelIcon className="font-light" />
                  </button>
                }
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
              color={newNotification?.id ? "primary" : "default"}
              variant="dot"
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
            tabOptions.map((item, index) => (
              <CustomTabPanel value={value} index={index} key={item.name}>
                {children}
              </CustomTabPanel>
            ))}
          {pathname.includes(DashboardRoutes.settings) && children}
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

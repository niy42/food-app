/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Box, Skeleton, Typography } from "@mui/material";
//import Link from "next/link";
import React, { Dispatch } from "react";
import DP from "@/assets/image/user-default.png";
import Cutlery from "@/assets/svg/cutlery.svg";
import Calendar from "@/assets/svg/calendar.svg";
//import ArrowRight from "@/assets/svg/arrow-right.svg";
import CancelIcon from "@/assets/svg/cancel-light.svg";
//import Pantry from "@/assets/image/pf-default.jpg";
import Settings from "@/assets/svg/settings.svg";
//import PlusIcon from "@/assets/svg/plus.svg";
import Chef from "@/assets/image/chef.png";
import AddIcon from "@mui/icons-material/Add";
import useDashboardMenu from "./hooks/useDashboardMenu";
import { PFModal } from "@/components/PFModal";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { capitalizeFirstLetter } from "@/utils/helpers";
import Image from "next/image";
import EmptyState from "@/assets/svg/orders-empty.svg";
import LogoutIcon from "@/assets/svg/log-out.svg";
import EmptyOrdersState from "@/assets/svg/empty-orders-state.svg";
import PFLogo from "@/assets/svg/pf-logo.svg";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { CashViewer } from "@/components/CashViewer";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import { PFDropdown } from "@/components/PFDropdown";
// import { useDashboardLayout } from "@/components/DashboardLayout/hooks/useDashboardLayout";
// import useUser from "@/utils/useUser";
import { useRouter } from "next/navigation";
import { appendQueryParams, setDashboardTab } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { DietaryNeeds } from "@/components/DietaryNeeds";
//import ReviewModal from "@/components/RatingsCard/ratingsCard";

const DashboardMenu = ({
  setUserTabPantry,
  setUserTabCheckout,
}: {
  setUserTabPantry: Dispatch<number | null>;
  setUserTabCheckout: Dispatch<number | null>;
}) => {
  const {
    business,
    isAdmin,
    navigateToPantrySettings,
    pantry,
    navigateToTeam,
    openPantryModal,
    closePantryModal,
    isPantryModalOpen,
    teamMembers,
    logoutUser,
    userPantry,
    navigateToSettings,
    isPantryLoading,
    isEmployee,
  } = useDashboardMenu({
    setUserTabPantry,
  });

  const router = useRouter();
  const handleNavigateToPantryPage = () => {
    router.push(
      appendQueryParams(DashboardRoutes.root, { section: btoa("pantry") })
    );
    setDashboardTab("pantry");
  };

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

  const onSelect = (value: any) => {
    if (value === "logout") {
      logoutUser();
    }
  };

  const formatText = (text = "") =>
    text.length > 8 ? `${text.slice(0, 8)}...` : text;

  return (
    <div className="flex flex-row sm:flex-col gap-x-6 h-full">
      {isAdmin ? (
        <>
          {/* MOBILE VIEW BLOCK */}
          <div className="hidden sm:block">
            <div className="flex flex-col gap-y-5">
              <div className="flex flex-row items-center justify-between">
                <PFLogo className="h-11 w-[30vw]" />
                <div className="flex flex-row gap-x-2">
                  <Settings
                    className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                    onClick={navigateToSettings}
                  />
                  <button onClick={() => logoutUser()}>
                    {business?.logoUrl ? (
                      <Image
                        src={business?.logoUrl || ""}
                        className="h-10 w-10 rounded-full"
                        height={44}
                        width={44}
                        alt="business-logo"
                      />
                    ) : (
                      <BizLogo className="h-10 w-10" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-row gap-x-3 items-center">
                <PFTextField
                  isSearch
                  placeholder="Search pantry ot team members"
                  className="rounded-full"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "80px !important",
                    },
                  }}
                />
                <PFIconButton shape={ButtonShapes.rounded}>
                  <AddIcon />
                </PFIconButton>
              </div>
            </div>
          </div>
          <div className="basis-[80%] sm:basis-[100%] flex flex-col justify-start gap-y-3 h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)] overflow-y-auto overflow-x-hidden hide-scrollbar">
            {/* <Typography className="text-xl !font-cormorant font-bold">
              Team&apos;s favourites
            </Typography> */}
            <div className="h-full flex flex-col gap-y-[18px]">
              {/* <div className="sm:hidden grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[18px] w-[calc((3_*_min(1fr)+_8px*2)_+_8px)]">
                <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
                <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
                <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
                <PFMealDetailsCard containerClassName="flex-1 h-[300px]" />
              </div>
              <div className="hidden sm:block">
                <div
                  className="flex flex-row gap-x-5 overflow-x-scroll w-[calc(100vw-32px)]"
                  style={{ scrollSnapType: "x mandatory" }}
                >
                  <PFMealDetailsCard containerClassName="w-[220px] h-[300px] flex-shrink-0" />
                  <PFMealDetailsCard containerClassName="w-[220px] h-[300px] flex-shrink-0" />
                  <PFMealDetailsCard containerClassName="w-[220px] h-[300px] flex-shrink-0" />
                  <PFMealDetailsCard containerClassName="w-[220px] h-[300px] flex-shrink-0" />
                </div>
              </div>
              <div className="w-full py-11 bg-white rounded-lg flex items-center justify-center">
                <Typography className="text-sm text-center font-medium w-[70%]">
                  No favorites to display.
                </Typography>
              </div> */}
              {/* MOBILE VIEW BLOCK */}
              <div className="hidden sm:block mt-3">
                <div className="flex flex-col gap-y-4">
                  <div className="flex flex-row items-center justify-between">
                    <Typography className="text-xl !font-cormorant font-bold">
                      Team members (
                      {!!teamMembers?.length ? teamMembers?.length : 0})
                    </Typography>
                    <button
                      onClick={navigateToTeam}
                      className="font-semibold text-orange underline text-xs"
                    >
                      View all
                    </button>
                  </div>
                  <div className="overflow-x-auto hide-scrollbar">
                    <div className="flex flex-row gap-x-6 w-max">
                      {isPantryLoading ? (
                        [...Array(5)].map((_, j) => (
                          <Box key={j}>
                            <Skeleton
                              variant="rounded"
                              height={40}
                              width="100%"
                            />
                          </Box>
                        ))
                      ) : Array.isArray(teamMembers) && teamMembers?.length ? (
                        teamMembers
                          .slice()
                          .sort((a, b) => {
                            const isAInActive =
                              !a?.invitee ||
                              (a.invitee && !a.invitee?.isActive);
                            const isBInActive =
                              !b?.invitee ||
                              (b.invitee && !b?.invitee.isActive);
                            return Number(isAInActive) - Number(isBInActive);
                          })
                          .map((member, index) => (
                            <div
                              key={index}
                              className="flex flex-col gap-y-[14px]"
                            >
                              <span className="relative">
                                <Image
                                  src={member?.invitee?.avatarUrl || DP}
                                  alt="dp"
                                  className="w-12 h-12 rounded-full"
                                  width={100}
                                  height={100}
                                />
                                <PFBadge className="absolute -bottom-1 left-[18%] text-xs bg-pfOrange px-3 rounded-2xl">
                                  0
                                </PFBadge>
                              </span>

                              <Typography
                                className={`text-center text-xs ${
                                  member?.email &&
                                  (member?.invitee?.first_name ||
                                    member?.invitee?.last_name)
                                    ? "text-textColor"
                                    : "text-textColorGray500"
                                }`}
                              >
                                {member?.invitee
                                  ? formatText(
                                      `${member?.invitee.first_name} ${member?.invitee.last_name}`
                                    )
                                  : formatText(member?.email)}
                              </Typography>
                            </div>
                          ))
                      ) : (
                        <div className="w-full py-11 rounded-lg flex items-center justify-center">
                          <Typography className="text-sm text-center font-medium w-[70%]">
                            No Team members to display.
                          </Typography>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {/* DESKTOP VIEW BLOCK */}
              <div className="flex flex-col gap-y-3">
                <div className="flex flex-row items-center justify-between">
                  <Typography className="text-xl !font-cormorant font-bold">
                    {`${capitalizeFirstLetter(business?.name) || ""}'s pantry`}
                  </Typography>
                  <button
                    className="flex flex-row gap-x-1 items-center justify-center !bg-pfOrange h-6 text-textColor py-[5px] px-3 rounded-full text-xs"
                    onClick={handleNavigateToPantryPage}
                  >
                    <AddIcon className="text-xs" /> Add to menu
                  </button>
                </div>
                {isPantryLoading ? (
                  <div className="flex flex-row flex-wrap gap-4">
                    {[...Array(3)].map((_, j) => (
                      <Box key={j} className="w-[30%]">
                        <Skeleton variant="rounded" height={250} />
                      </Box>
                    ))}
                  </div>
                ) : !!pantry?.length ? (
                  <>
                    {/* Desktop view */}
                    <div className="sm:hidden grid grid-cols-3 gap-3 w-full h-full auto-rows-fr xl:min-w-[900px] mx-auto ">
                      {pantry.map((item: any, index: number) => (
                        <div className="h-full" key={index}>
                          <PFMealDetailsCard
                            containerClassName="h-full"
                            data={item}
                            setUserTabCheckout={setUserTabCheckout}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Mobile View */}
                    <div className="hidden sm:grid grid-cols-2 gap-3 sm:w-full h-full overflow-y-auto pb-24">
                      {pantry.map((item: any, index: number) => (
                        <div key={index} className="bg-white p-2 rounded-lg">
                          <PFMealDetailsCard
                            containerClassName="h-auto w-full flex flex-col"
                            data={item}
                            setUserTabCheckout={setUserTabCheckout}
                            sx={{
                              backgroundImage: "none",
                              backgroundColor: "transparent",
                              boxShadow: "none",
                              borderRadius: "8px",
                              height: "100%",
                              position: "relative",
                            }}
                          >
                            {({ openModal, mealData }) => (
                              <>
                                <div className="relative w-full h-[140px]">
                                  <Image
                                    src={
                                      item?.pantryItem?.imageUrl ||
                                      mealData?.imageUrl ||
                                      DP
                                    }
                                    alt="meal-image"
                                    className="rounded-lg object-cover w-full h-full"
                                    width={100}
                                    height={100}
                                  />
                                  <button
                                    className="absolute top-2 right-2 bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openModal();
                                    }}
                                  >
                                    <AddIcon className="text-gray-800 w-5 h-5" />
                                  </button>
                                </div>
                                <div className="flex flex-col gap-y-2 mt-2">
                                  <Typography
                                    className="font-semibold text-sm text-textColor leading-tight"
                                    style={{
                                      letterSpacing: "-0.1px",
                                    }}
                                  >
                                    {item?.pantryItem?.name || mealData.name}
                                  </Typography>
                                  <Typography
                                    className="text-xs text-textColorGray500 line-clamp-1"
                                    style={{
                                      fontFamily: "Inter, sans-serif",
                                      letterSpacing: "-0.1px",
                                    }}
                                  >
                                    {item?.pantryItem?.vendor ||
                                      mealData.description ||
                                      ""}{" "}
                                  </Typography>
                                  <DietaryNeeds
                                    meal={item?.pantryItem || mealData}
                                  />
                                  <div className="flex items-center gap-x-1 mt-2 w-full">
                                    <Image
                                      src={Chef}
                                      alt="chef-cap"
                                      className="h-3 w-3"
                                    />
                                    <Typography className="text-xs text-orange">
                                      {item?.pantryItem?.business?.name ||
                                        mealData.vendor ||
                                        ""}
                                    </Typography>
                                  </div>
                                  <div className="mt-1 ">
                                    <CashViewer
                                      amount={
                                        item?.pantryItem?.price ||
                                        mealData.price ||
                                        0
                                      }
                                      className="bg-white rounded-full px-2 py-0.5 inline-flex items-center"
                                      valueClassName="font-semibold text-xs text-textColorGray500"
                                      symbolClassName="font-semibold text-xs text-textColorGray500"
                                      decimal={0}
                                    />
                                  </div>
                                </div>
                              </>
                            )}
                          </PFMealDetailsCard>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="bg-white w-full h-[calc(100vh-200px)] sm:h-[calc(100vh-450px)] rounded-lg flex items-center justify-center">
                    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
                      <EmptyState className="h-[100px] w-[100px]" />
                      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                        No Pantry yet.
                      </Typography>
                      <Typography className=" text-center text-xs text-textColorGray500">
                        Go to your business profile to add items to your pantry.
                      </Typography>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* DESKTOP VIEW BLOCK */}
          <div className="basis-[20%] flex flex-col justify-start gap-y-4 sm:hidden">
            <div className="flex flex-row items-center justify-between">
              <Typography className="text-xl !font-cormorant font-bold">
                Team members ({teamMembers?.length})
              </Typography>
              <button
                onClick={navigateToTeam}
                className="font-semibold text-orange underline text-xs"
              >
                View all
              </button>
            </div>
            <div className="flex flex-col gap-y-4 h-[calc(100vh-196px)] overflow-y-auto bg-white rounded-2xl p-4 hide-scrollbar">
              {teamMembers?.length ? (
                teamMembers
                  .slice()
                  .sort((a, b) => {
                    const isAInActive =
                      !a.accepted || (a.invitee && !a.invitee?.isActive);
                    const isBInActive =
                      !b.accepted || (b.invitee && !b.invitee?.isActive);
                    return Number(isAInActive) - Number(isBInActive);
                  })
                  .map((member, index) => (
                    <PFMenuItem
                      className="p-0"
                      menuItemClassName="flex-1 flex flex-row gap-x-3 p-0"
                      key={index}
                      startItem={
                        <Image
                          src={member?.invitee?.avatarUrl || DP}
                          alt="dp"
                          className="w-9 h-9 rounded-full"
                          width={100}
                          height={100}
                        />
                      }
                      centerItem={
                        <div className="flex flex-col gap-y-1">
                          {member?.invitee ? (
                            <Typography className="text-center text-xs">
                              {member?.invitee.first_name}{" "}
                              {member?.invitee.last_name}{" "}
                            </Typography>
                          ) : (
                            <Typography className="text-center text-xs text-textColorGray500 text-wrap">
                              {member?.email}
                            </Typography>
                          )}
                          <Typography className="text-textColorGray500 text-xs">
                            0 dishes
                          </Typography>
                        </div>
                      }
                    />
                  ))
              ) : (
                <div className="sm:block sm:bg-white w-ful; h-full rounded-lg flex items-center justify-center">
                  <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
                    <EmptyOrdersState className="h-[100px] w-[100px]" />
                    <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                      No team members yet.
                    </Typography>

                    <Typography className=" text-center text-xs text-textColor">
                      Go to your business profile to Invite Team Members to get
                      started.
                    </Typography>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : isEmployee ? (
        <>
          <div className="flex flex-col gap-y-3 w-full h-[calc(100vh-160px)]">
            <div className="hidden sm:block">
              <div className="flex flex-col gap-y-5">
                <div className="flex flex-row items-center justify-between">
                  <PFLogo className="h-11 w-[30vw]" />
                  <div className="flex flex-row gap-x-2">
                    <Settings
                      className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                      onClick={navigateToSettings}
                    />
                    <PFDropdown
                      triggerComponent={
                        business?.logoUrl ? (
                          <Image
                            src={business?.logoUrl || ""}
                            className="h-10 w-10 rounded-full"
                            height={44}
                            width={44}
                            alt="business-logo"
                          />
                        ) : (
                          <BizLogo className="h-10 w-10" />
                        )
                      }
                      options={USERS_LOGOUT_OPTIONS}
                      itemClassName="!p-1 !py-2"
                      onSelect={onSelect}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-x-3 items-center">
                  <PFTextField
                    isSearch
                    className="rounded-full"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "80px !important",
                      },
                    }}
                  />
                  <PFIconButton shape={ButtonShapes.rounded}>
                    <AddIcon />
                  </PFIconButton>
                </div>
              </div>
            </div>
            {isPantryLoading ? (
              <div className="flex flex-row flex-wrap gap-4">
                {[...Array(3)].map((_, j) => (
                  <Box key={j} className="w-[30%]">
                    <Skeleton variant="rounded" height={250} />
                  </Box>
                ))}
              </div>
            ) : (
              <>
                {!userPantry ||
                  (!userPantry?.length && (
                    <div className="flex flex-col gap-y-3 w-full">
                      <Typography className="!font-cormorant font-bold">
                        To-dos 🌿
                      </Typography>
                      <div className="flex flex-row gap-x-3">
                        <button
                          className="flex-1 flex flex-row sm:flex-col sm:gap-y-2 items-start justify-between bg-white rounded-2xl p-3"
                          onClick={navigateToPantrySettings}
                        >
                          <div className="flex flex-row gap-x-2 items-start justify-start">
                            <span className="p-3 rounded-full bg-bgColor">
                              <Cutlery />
                            </span>
                            <div className="flex flex-col gap-y-[7px] items-start justify-start h-full">
                              <Typography className="text-xs font-medium">
                                Create my pantry
                              </Typography>
                              <Typography className="sm:hidden text-xs text-textColorGray500">
                                Select your meals from {business?.name || ""}{" "}
                                pantry
                              </Typography>
                            </div>
                          </div>
                          <Typography className="sm:block hidden text-left text-xs text-textColorGray500">
                            Select your meals from {business?.name || ""} pantry
                          </Typography>
                        </button>
                        <button
                          className="flex-1 flex flex-row sm:flex-col sm:gap-y-2  items-start justify-between bg-white rounded-2xl p-3"
                          onClick={openPantryModal}
                        >
                          <div className="flex flex-row gap-x-2 items-start justify-start">
                            <span className="p-3 rounded-full bg-bgColor">
                              <Calendar />
                            </span>
                            <div className="flex flex-col gap-y-[7px] items-start justify-start">
                              <Typography className="text-xs font-medium text-start">
                                Setup a meal schedule
                              </Typography>
                              <Typography className="sm:hidden text-xs text-textColorGray500">
                                Create a meal schedule for yourself from{" "}
                                {business?.name || ""}
                                pantry
                              </Typography>
                            </div>
                          </div>
                          <Typography className="text-left sm:block hidden text-xs text-textColorGray500">
                            Create a meal schedule for yourself from{" "}
                            {business?.name || ""} pantry
                          </Typography>
                        </button>
                      </div>
                    </div>
                  ))}
                <div className="flex flex-col gap-y-3 w-full h-full">
                  <div className="flex flex-row items-center justify-between">
                    <Typography className="text-xl !font-cormorant font-bold">
                      My pantry
                    </Typography>
                    <button
                      className="flex flex-row gap-x-1 items-center justify-center !bg-pfOrange h-6 text-textColor py-[5px] px-3 rounded-full text-xs"
                      onClick={navigateToPantrySettings}
                    >
                      <AddIcon className="text-xs" /> Add to menu
                    </button>
                  </div>

                  {userPantry && !!userPantry.length ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full h-full overflow-y-auto hide-scrollbar">
                      {userPantry.map((item: any, index: number) => (
                        <PFMealDetailsCard
                          containerClassName="h-[200px] w-full"
                          data={item}
                          key={index}
                          setUserTabCheckout={setUserTabCheckout}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex-1 w-full h-full bg-white flex flex-col items-center justify-center text-center">
                      <EmptyState className="h-[100px] w-[100px]" />
                      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                        No Pantry yet.
                      </Typography>
                      <Typography className="text-center text-xs text-textColorGray500">
                        Go to your user pantry to add items to your pantry.
                      </Typography>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
          <PFModal
            isOpen={isPantryModalOpen}
            onClose={closePantryModal}
            className="rounded-lg max-w-[480px]"
          >
            <div className="flex flex-col gap-y-6">
              <div>
                <div className="flex flex-row items-center justify-between flex-nowrap">
                  <Typography className="w-[90%] font-bold !font-cormorant">
                    Meal schedule failed
                  </Typography>
                  <CancelIcon
                    className="cursor-pointer"
                    onClick={closePantryModal}
                  />
                </div>
                <Typography className="w-[90%] text-xs text-textColorGray500">
                  You can&apos;t schedule meals when there is no meal selected
                  in your pantry. Create your pantry from the menu list of
                  {business?.name || ""} pantry.
                </Typography>
              </div>
              <div className="flex flex-row gap-x-3">
                <button
                  className="flex-1 py-[6px] px-3 border border-solid border-otpBorder text-xs font-semibold rounded-2xl"
                  onClick={closePantryModal}
                >
                  No, cancel
                </button>
                <button
                  className="flex-1 py-[6px] px-3 bg-orange text-white text-xs font-semibold rounded-2xl"
                  onClick={navigateToPantrySettings}
                >
                  Setup my pantry
                </button>
              </div>
            </div>
          </PFModal>
        </>
      ) : null}
      {/* <PFModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        className="rounded-2xl w-[400px]"
      >
        <div className="flex flex-col gap-y-6">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-y-1">
              <Typography className="font-bold !font-cormorant">
                Quantity
              </Typography>
              <Typography className="text-xs text-textColorGray500">
                Add quantity of this meal
              </Typography>
            </div>
            <CancelIcon
              onClick={() => {
                setIsOpen(false);
              }}
            />
          </div>
          <div className="flex flex-col gap-y-3">
            <div className="flex flex-row gap-x-2">
              <Image
                src={meal.imageUrl || Product}
                alt="qty-image"
                className="h-11 w-11 rounded-lg"
                width={100}
                height={100}
              />
              <div className="flex flex-col gap-y-1">
                <Typography className="!font-cormorant font-semibold">
                  {selectedMeal?.name}
                </Typography>
                <CashViewer
                  amount={selectedMeal?.price}
                  valueClassName="text-textColorGray500 text-xs"
                  symbolClassName="text-textColorGray500 text-xs"
                />
              </div>
            </div>
            <PFTextField
              type="number"
              endIcon={<span>Qty</span>}
              value={value}
              onChange={(e: any) => {
                const value = Math.max(1, parseInt(e.target.value || "", 10));
                setValue(value);
              }}
            />
          </div>
          <div className="flex flex-row gap-x-2">
            <button
              className="flex-1 border border-solid border-otpBorder rounded-full font-semibold text-xs py-[5px] px-3"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Cancel
            </button>
            <button
              className="flex-1 font-semibold text-xs text-white bg-orange rounded-full py-[5px] px-3"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Add to checkout
            </button>
          </div>
        </div>
      </PFModal> */}
    </div>
  );
};

export default DashboardMenu;

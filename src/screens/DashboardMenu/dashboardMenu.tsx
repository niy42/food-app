/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Box, Skeleton, Typography } from "@mui/material";
import DP from "@/assets/image/user-default.png";
import Cutlery from "@/assets/svg/cutlery.svg";
import Calendar from "@/assets/svg/calendar.svg";
import Settings from "@/assets/svg/settings.svg";
import Chef from "@/assets/svg/chef-hat-golden.svg";
import AddIcon from "@mui/icons-material/Add";
import useDashboardMenu from "./hooks/useDashboardMenu";
import { PFModal } from "@/components/PFModal";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { capitalizeFirstLetter } from "@/utils/helpers";
import Image from "next/image";
import EmptyState from "@/assets/svg/orders-empty.svg";
import EmptyOrdersState from "@/assets/svg/empty-orders-state.svg";
import PFLogo from "@/assets/svg/pf-logo.svg";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { CashViewer } from "@/components/CashViewer";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import { PFDropdown } from "@/components/PFDropdown";
import { useRouter } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { DietaryNeeds } from "@/components/DietaryNeeds";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import { BDTextField } from "@/components/FormFields/BDTextField";

const DashboardMenu = () => {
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
    // updateDashboardCheckout,
    formInstance,
    searchResults,
    search,
    handleSearchNavigate,
    setSearchValue,
  } = useDashboardMenu();

  const router = useRouter();
  const handleNavigateToPantryPage = () => {
    router.push(DashboardRoutes.dashboardPantry);
  };

  const onSelect = (value: any) => {
    if (value === "logout") {
      logoutUser();
    }
  };

  const formatText = (text = "") =>
    text?.length > 8 ? `${text.slice(0, 8)}...` : text;

  const { control } = formInstance;

  return (
    <div className="flex flex-row sm:flex-col gap-x-6 h-full">
      {isAdmin ? (
        <>
          {/* MOBILE VIEW BLOCK */}
          <div className="hidden sm:block">
            <div className="flex flex-col gap-y-5">
              <div className="flex flex-row items-center justify-between">
                <PFLogo className="h-11 w-[30vw]" />
                <div className="hidden sm:flex flex-row items-center justify-between">
                  <div className="flex flex-row gap-x-2">
                    <Settings
                      className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                      onClick={navigateToSettings}
                    />
                    <PFDropdown
                      triggerComponent={
                        business?.logoUrl ? (
                          <div className="h-10 w-10 rounded-full border border-gray-100 border-solid">
                            {" "}
                            <Image
                              src={business?.logoUrl || ""}
                              className="h-full w-full rounded-full block object-cover"
                              height={35}
                              width={35}
                              alt="business-logo"
                            />
                          </div>
                        ) : (
                          <BizLogo className="h-10 w-10" />
                        )
                      }
                      options={Users_Logout_Options()}
                      itemClassName="!p-1 !py-2"
                      dialogBodyClassName="!p-2 !overflow-y-hidden"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-row gap-x-3 items-center relative">
                <BDTextField
                  name="search"
                  control={control}
                  inputClasses="z-[9999] h-11"
                  isSearch
                  placeholder="Search pantry of team members"
                  className="rounded-full -z-[999]"
                  endIcon={
                    <CancelIcon
                      className="font-light"
                      onClick={() => {
                        setSearchValue("search", "");
                      }}
                    />
                  }
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "80px !important",
                    },
                  }}
                />
                <PFIconButton
                  shape={ButtonShapes.rounded}
                  onClick={handleNavigateToPantryPage}
                >
                  <AddIcon />
                </PFIconButton>
                {!!search && (
                  <Box className="absolute top-11 left-0 bg-white z-[99999] w-full rounded">
                    <Box className="flex flex-col gap-y-3 overflow-y-auto max-h-[250px] p-3">
                      {!!searchResults?.length ? (
                        searchResults?.map((item: any, index: number) => (
                          <PFMenuItem
                            onClick={() =>
                              handleSearchNavigate(item.type, item.id)
                            }
                            className="p-0"
                            menuItemClassName=" p-0 flex flex-row items-center justify-between"
                            key={index}
                            startItem={
                              <div className="flex flex-row items-center gap-x-3">
                                <Image
                                  src={item.image || DP}
                                  alt="dp"
                                  className="w-9 h-9 rounded-full"
                                  width={100}
                                  height={100}
                                />
                                <Typography className="font-medium">
                                  {item.name}
                                </Typography>
                              </div>
                            }
                            centerItem={
                              <CancelIcon className="text-textColorGray500" />
                            }
                          />
                        ))
                      ) : (
                        <div className="flex flex-col gap-y-3 items-center justify-center">
                          <EmptyState className="w-[150px] h-[150px]" />
                          <Typography className="mt-1 text-lg !font-cormorant font-bold">
                            {search ? "Search not found" : "Search"}
                          </Typography>
                          <Typography className="text-xs font-medium">
                            {search
                              ? "Try entering a different input for search"
                              : "Try entering search value"}
                          </Typography>
                        </div>
                      )}
                    </Box>
                  </Box>
                )}
              </div>
            </div>
          </div>

          <div
            className="basis-[80%] sm:basis-[100%] flex flex-col justify-start gap-y-3 h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)] overflow-y-auto overflow-x-hidden hide-scrollbar"
            style={{
              overscrollBehaviorY: "none",
              WebkitOverflowScrolling: "auto",
            }}
          >
            <div className="h-full flex flex-col gap-y-[18px]">
              {/* MOBILE VIEW BLOCK */}
              <div className="hidden sm:block mt-3">
                <div className="flex flex-col gap-y-4">
                  <div className="flex flex-row items-center justify-between">
                    <Typography className="text-xl sm:!ml-2 !font-cormorant font-bold">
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
                    <div
                      className={`${
                        teamMembers?.length >= 1 ? "w-max" : "w-full"
                      } flex flex-row gap-x-6`}
                    >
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
                      ) : Array.isArray(teamMembers) &&
                        teamMembers?.length >= 1 ? (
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
                        <div className="flex flex-1 items-center justify-center py-11 rounded-lg">
                          <Typography className="text-sm text-center font-medium">
                            No Team members to display.
                          </Typography>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* DESKTOP VIEW BLOCK */}
              <div className="flex flex-col gap-y-3 overflow-hidden">
                <div className="flex flex-row items-center justify-between shrink-0">
                  <Typography className="text-xl sm:!ml-2 !font-cormorant font-bold">
                    {`${capitalizeFirstLetter(business?.name) || ""}'s pantry`}
                  </Typography>
                  <button
                    className="flex flex-row gap-x-1 items-center justify-center !bg-pfOrange h-6 text-textColor py-[5px] px-3 rounded-full text-xs"
                    onClick={handleNavigateToPantryPage}
                  >
                    <AddIcon className="text-xs" /> Add to menu
                  </button>
                </div>
                <div className="overflow-y-auto px-1 hide-scrollbar mt-1 h-[calc(100vh-100px)]">
                  {isPantryLoading ? (
                    <div className="flex flex-row flex-wrap gap-4">
                      {[...Array(4)].map((_, j) => (
                        <Box key={j} className="w-[30%] sm:w-[45%]">
                          <Skeleton variant="rounded" height={250} />
                        </Box>
                      ))}
                    </div>
                  ) : !!pantry?.length ? (
                    <>
                      {/* Desktop view */}
                      <div className="sm:hidden grid grid-cols-3 gap-3 w-full auto-rows-fr xl:min-w-[900px] mx-auto">
                        {pantry.map((item: any, index: number) => (
                          <div className="h-full" key={index}>
                            <PFMealDetailsCard
                              containerClassName="h-full"
                              data={item}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Mobile View */}
                      <div
                        className="hidden sm:grid grid-cols-2 gap-2 h-[calc(100vh-360px)] overflow-y-auto pb-24 hide-scrollbar"
                        style={{
                          overscrollBehaviorY: "none",
                          WebkitOverflowScrolling: "auto",
                        }}
                      >
                        {pantry.map((item: any, index: number) => (
                          <div key={index} className="bg-white p-2 rounded-lg">
                            <PFMealDetailsCard
                              containerClassName="h-auto w-full flex flex-col"
                              data={item}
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
                                      className="font-semibold text-sm text-textColor leading-tight truncate"
                                      style={{
                                        letterSpacing: "-0.1px",
                                      }}
                                    >
                                      {item?.pantryItem?.name || mealData.name}
                                    </Typography>
                                    <div className="flex !items-center gap-x-1 w-full">
                                      <Chef />
                                      <Typography className="text-xs text-orange">
                                        {item?.pantryItem?.business?.name ||
                                          mealData.vendor ||
                                          ""}
                                      </Typography>
                                    </div>
                                    <Typography
                                      className="text-xs text-textColorGray500 line-clamp-1 truncate"
                                      style={{
                                        fontFamily: "Inter, sans-serif",
                                        letterSpacing: "-0.1px",
                                      }}
                                    >
                                      {mealData.description || ""}{" "}
                                    </Typography>
                                    <div className="">
                                      <CashViewer
                                        amount={
                                          item?.pantryItem?.price ||
                                          mealData.price ||
                                          0
                                        }
                                        className="bg-white rounded-full py-0.5 inline-flex items-center"
                                        valueClassName="font-semibold text-xs text-textColorGray500"
                                        symbolClassName="font-semibold text-xs text-textColorGray500"
                                        decimal={0}
                                      />
                                    </div>
                                    <DietaryNeeds
                                      meal={item?.pantryItem || mealData}
                                      maxNumberShown={1}
                                    />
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
                          Go to your business profile to add items to your
                          pantry.
                        </Typography>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          {/* DESKTOP VIEW BLOCK */}
          <div className="basis-[20%] flex flex-col justify-start gap-y-4 sm:hidden">
            <div className="flex flex-row items-center justify-between">
              <Typography className="text-xl sm:!ml-4 !font-cormorant font-bold">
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
                [...teamMembers]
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
                          className="w-9 min-w-9 h-9 rounded-full"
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
                      options={Users_Logout_Options()}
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
                      onClick={handleNavigateToPantryPage}
                    >
                      <AddIcon className="text-xs" /> Add to menu
                    </button>
                  </div>

                  {userPantry && !!userPantry?.length ? (
                    <div className="h-[calc(100vh-200px)] overflow-y-auto hide-scrollbar">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
                        {userPantry.map((item: any, index: number) => (
                          <PFMealDetailsCard
                            containerClassName="h-fit"
                            data={item}
                            key={index}
                            // mealCardContainerClassName="!min-w-fit"
                          />
                        ))}
                      </div>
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
    </div>
  );
};

export default DashboardMenu;

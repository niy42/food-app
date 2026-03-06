/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import FilterIcon from "@/assets/svg/filter-empty.svg";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Checkbox from "@/assets/svg/Checkbox.svg";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import { PFButton } from "@/components/PFButton";
import VendorSelectFilter from "@/components/VendorSelectFilter/vendorSelectFilter";
import useDashboardPantry from "./hooks/useDashboardPantry";
import SuccessfulPantryModal from "@/components/SuccessfulPantryModal/successfulPantryModal";
import EmptyState from "@/assets/svg/orders-empty.svg";
import PantryEmptyState from "@/assets/svg/myPantry-empty.svg";
import DeleteIcon from "@/assets/svg/trash-2.svg";
import { DataRenderer } from "@/components/DataRenderer";
import Link from "next/link";
import CustomMealCard from "@/components/CustomMealCard/customMealCard";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";
import DefaultImage from "@/assets/image/pf-default.jpg";
import Image from "next/image";
import { CashViewer } from "@/components/CashViewer";
import ChefHeartIcon from "@/assets/svg/chef-hat.svg";
import { PFModal } from "@/components/PFModal";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import Settings from "@/assets/svg/settings.svg";
import { PFDropdown } from "@/components/PFDropdown";
import { PantryFloatingButton } from "./pantryFloatingButton";

const DashboardPantry = () => {
  const {
    business,
    openModal,
    closeModal,
    isOpen,
    handleClickRadio,
    selectedVendor,
    vendorMeals,
    isSaving,
    vendors,
    handleSelectedMeal,
    selectedMeal,
    closeSuccessModal,
    isSuccessOpen,
    isLoadingVendorPantries,
    isLoadingVendors,
    setFilters,
    onSaveChanges,
    navigateToSettings,
  } = useDashboardPantry();
  const [isPantryModalOpen, setIsPantryModalOpen] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const handleOpenPantryModal = () => setIsPantryModalOpen(true);
  const handleClosePantryModal = () => setIsPantryModalOpen(false);
  const handleOpenVendorModal = () => setIsVendorModalOpen(true);
  const handleCloseVendorModal = () => setIsVendorModalOpen(false);
  const [vendorSearchValue, setVendorSearchValue] = useState("");

  console.log("Vendors: ", vendors);

  const filteredVendors = vendors?.filter((cat: any) =>
    cat?.name?.toLowerCase()?.includes(vendorSearchValue?.toLowerCase())
  );

  // Shared vendor list rendering logic (Mobile and Desktop)
  const renderVendorList = () => (
    <>
      <PFTextField
        placeholder="Search Vendors"
        endIcon={<SearchIcon className="text-textColorGray500" />}
        value={vendorSearchValue}
        onChange={(e) => {
          setVendorSearchValue(e.target.value);
        }}
        className="mb-4"
      />
      <DataRenderer
        isLoading={isLoadingVendors}
        isEmpty={!vendors?.length}
        renderEmpty={
          <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center bg-white">
            <EmptyState className="w-24 h-24" />
            <Typography className="text-xs font-medium">
              No Vendors found
            </Typography>
          </div>
        }
      >
        {() => (
          <div className="flex flex-col gap-y-2 sm:gap-y-6 sm:h-auto sm:max-h-max max-h-[50vh] overflow-y-auto hide-scrollbar">
            {filteredVendors.map((vendorItem: any, index: number) => (
              <PFMenuItem
                key={index}
                className="!p-0"
                onClick={() => {
                  handleClickRadio(vendorItem);
                }}
                menuItemClassName={`flex flex-row gap-x-4 border border-solid ${
                  !selectedVendor.includes(vendorItem?.id)
                    ? "border-textInitialGrey"
                    : "border-orange"
                } rounded-lg !px-2`}
                startItem={
                  <div className="flex flex-row gap-x-4 items-center">
                    {selectedVendor.includes(vendorItem?.id) ? (
                      <Checkbox />
                    ) : (
                      <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                    )}
                    <Typography className="!font-medium !text-xs">
                      {vendorItem?.name || ""}
                    </Typography>
                  </div>
                }
                endItem={
                  <Link href={`/dashboard/vendor/${vendorItem?.id}`}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="py-1 px-2 bg-orange rounded-[32px]"
                    >
                      <Typography className="!text-[10px] text-white">
                        View
                      </Typography>
                    </button>
                  </Link>
                }
                endClassName="self-center"
                centerClassName="flex-1"
              />
            ))}

            <div className="hidden sm:flex w-full mt-2 mx-auto items-center justify-center">
              <PFButton
                loading={isSaving}
                className="!h-11 w-full"
                onClick={onSaveChanges}
              >
                Save changes
              </PFButton>
            </div>
          </div>
        )}
      </DataRenderer>
    </>
  );

  return (
    <>
      <div className="sm:bg-white sm:rounded-t-2xl relative flex flex-row sm:flex-col sm:px-3 sm:py-4 gap-0 w-full h-[calc(100vh-150px)] sm:h-full sm:overflow-y-hidden">
        {/* Header Section */}
        <div className="flex flex-col sm:w-full">
          <div className="sm:flex sm:items-center sm:justify-between hidden">
            <Typography className=" sm:flex !text-sm !font-cormorant font-bold">
              Select Dishes For Your Pantry
            </Typography>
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
          <Typography className="hidden -mt-2 font-medium text-xs text-textColorGray500">
            Manage Pantry
          </Typography>
        </div>

        {/* Main Section */}
        <div className="sm:bg-white sm:mt-0 flex sm:flex-col flex-row gap-x-4 w-full sm:w-full sm:h-fit">
          <div className="sm:flex-col flex-1 sm:gap-y-4 sm:bg-white md:p-4 sm:pt-0 sm:rounded-t-2xl sm:rounded-b-none sm:w-full flex flex-col gap-y-4 bg-white rounded-2xl w-full md:min-w-[260px]">
            <div className="flex flex-col gap-y-2 ">
              <div className="sm:mt-0 flex flex-col space-y-1">
                <Typography className="!font-cormorant font-bold text-xl">
                  Vendors
                </Typography>
                <Typography className="text-xs text-textColorGray500">
                  Select a max of 3 vendors to your pantry
                </Typography>
              </div>
            </div>
            <div className="sm:mt-2 sm:flex sm:items-center sm:gap-x-2 hidden">
              <div
                className="relative flex-1 border border-solid border-otpBorder rounded-lg p-2 text-sm text-textColorGray500 cursor-pointer"
                onClick={handleOpenVendorModal}
              >
                <span>Select Vendors</span>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                  <svg
                    className="w-4 h-4 text-textColorGray500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              <button
                className="border border-solid border-otpBorder p-2 rounded-lg"
                onClick={openModal}
              >
                <FilterIcon className="text-textColorGray500" />
              </button>
            </div>
            {/* Desktop Vendor List */}
            <div className="sm:hidden block">{renderVendorList()}</div>
          </div>

          {/* Desktop and Mobile Meal Selection Section */}
          <div
            className={`${
              vendorMeals?.length > 0 && "sm:h-screen"
            } flex-grow sm:px-0 p-2 sm:mt-6 rounded-2xl flex flex-col gap-y-2 bg-white w-full md:min-w-[650px]`}
          >
            <Typography className=" sm:hidden mt-0 px-4 py-2 !font-cormorant !font-bold">
              Select Dishes For Your Pantry
            </Typography>
            <div
              className={`sm:bg-purple-50 sm:rounded-b-lg sm:rounded-t-xl sm:p-2 sm:flex-1 overflow-y-auto hide-scrollbar ${
                isLoadingVendorPantries && "h-full rounded-lg"
              }`}
            >
              <DataRenderer
                isLoading={isLoadingVendorPantries}
                isEmpty={!vendorMeals?.length}
                renderEmpty={
                  <div className="flex items-center justify-center h-[calc(100vh-320px)] w-full">
                    <div className="flex flex-col gap-2 items-center">
                      <EmptyState className="w-40 h-40" />
                      <Typography className="sm:!text-xs !text-center font-medium">
                        No Meals Selected
                      </Typography>
                    </div>
                  </div>
                }
              >
                {() => (
                  <div className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] 2xl:grid-cols-[repeat(3,_minmax(0,_1fr))] sm:flex sm:flex-col gap-[18px] sm:gap-4 w-[calc((2_*_min(1fr)+_16px*2)_+_16px)] lg:w-[calc((3_*_min(1fr)+_16px*3)_+_16px)] sm:w-full md:h-[calc(100vh-150px)] sm:h-[calc(100vh-350px)] sm:pb-4 overflow-y-auto hide-scrollbar">
                    {vendorMeals.map((meal: any, index: number) => (
                      <div
                        key={index}
                        className="relative sm:flex sm:flex-col sm:bg-white sm:rounded-lg sm:shadow-sm"
                      >
                        <CustomMealCard
                          containerClassName="flex-1 w-full"
                          key={index}
                          data={meal}
                          isSelected={
                            !!(selectedMeal || [])
                              .map((item: any) => item.id)
                              .includes(meal.id)
                          }
                          onClickButton={() => {
                            handleSelectedMeal(meal);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </DataRenderer>
              {/* My Pantry Button for Mobile */}
              <PantryFloatingButton
                handleOpenPantryModal={handleOpenPantryModal}
                selectedMeal={selectedMeal}
              />
            </div>
          </div>

          {/* My Pantry Section (Desktop Only) */}
          <div className="w-[600px] sm:hidden flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl">
            <Typography className="!font-cormorant font-bold">
              My Pantry
            </Typography>
            <div className="flex flex-col gap-y-2 h-[calc(100vh-285px)] overflow-y-auto hide-scrollbar">
              {!!selectedMeal?.length ? (
                selectedMeal?.map((item: any, index: number) => (
                  <PFMenuItem
                    key={index}
                    className="!p-0"
                    menuItemClassName="flex flex-row gap-x-4 border border-solid border-textInitialGrey rounded-lg !px-2"
                    startItem={
                      <Image
                        src={item?.imageUrl || DefaultImage}
                        alt={item?.name || "Meal Image"}
                        width={100}
                        height={100}
                        style={{ objectFit: "cover" }}
                        className="h-[90px] w-[76px] rounded object-cover"
                      />
                    }
                    centerItem={
                      <Box className="flex flex-col gap-y-2 z-0">
                        <Typography className="!font-semibold !text-xs">
                          {item?.name || ""}
                        </Typography>
                        <Typography className="flex flex-row gap-x-1 items-center !text-[10px] !text-primary300">
                          <ChefHeartIcon />
                          {item?.business?.name || ""}
                        </Typography>
                        <CashViewer
                          amount={item?.price || 0}
                          valueClassName="!text-xs !text-textColorGray500"
                          symbolClassName="!text-xs !text-textColorGray500"
                        />
                      </Box>
                    }
                    endItem={
                      <button onClick={() => handleSelectedMeal(item)}>
                        <DeleteIcon className="!text-trashRed" />
                      </button>
                    }
                    endClassName="self-center"
                    centerClassName="flex-1"
                  />
                ))
              ) : (
                <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center">
                  <PantryEmptyState className="w-40 h-40" />
                  <Typography className="text-sm font-medium">
                    No Pantry Selected
                  </Typography>
                </div>
              )}
            </div>
            {selectedMeal?.length > 0 && (
              <PFButton
                loading={isSaving}
                className="!h-11"
                onClick={onSaveChanges}
              >
                Save changes
              </PFButton>
            )}
          </div>
        </div>

        {/* My Pantry Modal - Mobile */}
        <PFModal
          isOpen={isPantryModalOpen}
          onClose={handleClosePantryModal}
          height="80vh"
          width="90%"
          radius="16px"
          className="z-50"
        >
          <div className="p-4 overflow-y-auto hide-scrollbar">
            <Typography className="!font-cormorant font-bold mb-4">
              My Pantry
            </Typography>
            <div className="flex flex-col gap-y-2 overflow-y-auto max-h-[calc(80vh-100px)] w-full hide-scrollbar">
              {!!selectedMeal?.length ? (
                selectedMeal.map((item: any, index: number) => (
                  <PFMenuItem
                    key={index}
                    className="!p-0"
                    menuItemClassName="flex flex-row gap-x-4 border border-solid border-textInitialGrey rounded-lg !px-2"
                    startItem={
                      <Image
                        src={item?.imageUrl || DefaultImage}
                        alt={item?.name || "Meal Image"}
                        width={100}
                        height={100}
                        style={{ objectFit: "cover" }}
                        className="h-[90px] w-[76px] rounded object-cover"
                      />
                    }
                    centerItem={
                      <Box className="flex flex-col gap-y-2">
                        <Typography className="!font-semibold !text-xs">
                          {item?.name || ""}
                        </Typography>
                        <Typography className="flex flex-row gap-x-1 items-center !text-[10px] !text-primary300">
                          <ChefHeartIcon />
                          {item?.business?.name || ""}
                        </Typography>
                        <CashViewer
                          amount={item?.price || 0}
                          valueClassName="!text-xs !text-textColorGray500"
                          symbolClassName="!text-xs !text-textColorGray500"
                        />
                      </Box>
                    }
                    endItem={
                      <button onClick={() => handleSelectedMeal(item)}>
                        <DeleteIcon className="!text-trashRed" />
                      </button>
                    }
                    endClassName="self-center"
                    centerClassName="flex-1"
                  />
                ))
              ) : (
                <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center">
                  <PantryEmptyState className="w-40 h-40" />
                  <Typography className="text-sm font-medium">
                    No Pantry Selected
                  </Typography>
                </div>
              )}
              {selectedMeal?.length > 0 && (
                <div className="hidden sm:flex w-full mt-2 mx-auto items-center justify-center mb-4">
                  <PFButton
                    loading={isSaving}
                    className="!h-11 w-full"
                    onClick={onSaveChanges}
                  >
                    Save changes
                  </PFButton>
                </div>
              )}
            </div>
          </div>
        </PFModal>
      </div>

      {/* Vendor List Modal */}
      <PFModal
        isOpen={isVendorModalOpen}
        onClose={handleCloseVendorModal}
        width="100%"
        radius="8px"
        modalStyle={{
          height: "auto",
          borderRadius: "8px",
          alignItems: "flex-end",
          willChange: "transform",
          transition: "transform 0.3s ease-in-out",
        }}
      >
        <div className="sm:mt-1 flex flex-col space-y-2 sm:mb-4">
          <Typography className="!font-cormorant font-bold text-xl">
            Vendors
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            Select a max of 3 vendors to your pantry
          </Typography>
        </div>
        {renderVendorList()}
      </PFModal>

      <VendorSelectFilter
        closeModal={closeModal}
        onFilter={(event) => setFilters(event || {})}
        isOpen={isOpen}
        pfModalClassName="sm:left-0 w-full overflow-y-auto hide-scrollbar"
      />
      <SuccessfulPantryModal
        isOpen={isSuccessOpen}
        onClose={closeSuccessModal}
      />
    </>
  );
};

export default DashboardPantry;

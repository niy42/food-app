/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Pantry from "@/assets/image/pf-default.jpg";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { CashViewer } from "@/components/CashViewer";
import Checkbox from "@/assets/svg/Checkbox.svg";
import useCreatePantry from "./hooks/useCreatePantry";
import FilterIcon from "@/assets/svg/filter-empty.svg";
import EmptyState from "@/assets/svg/orders-empty.svg";
import LogoIcon from "@/assets/svg/pf-logo.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import VendorSelectFilter from "@/components/VendorSelectFilter/vendorSelectFilter";
import MealHat from "@/assets/svg/chef-hat.svg";
import { DataRenderer } from "@/components/DataRenderer";
import { DietaryNeeds } from "@/components/DietaryNeeds";
import { PFModal } from "@/components/PFModal";
import MealCard from "./component/Mealcard";

interface Vendor {
  id: string | number;
  name: string;
  menu?: Meal[];
}

interface Meal {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  isActive: boolean;
  business?: { name: string };
  dietaryNeeds?: string[];
}

const CreatePantry = () => {
  const {
    selectedPastries,
    // isIdPresent,
    handleClickPastries,
    backLink,
    handleGoToReviewPantry,
    handleClickRadio,
    selectedVendor,
    closeModal,
    isLoadingVendor,
    isOpen,
    vendors,
    isLoadingVendorPantries,
    setFilters,
    openModal,
  } = useCreatePantry();

  const [vendorSearchValue, setVendorSearchValue] = useState("");
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const handleOpenVendorModal = () => setIsVendorModalOpen(true);
  const handleCloseVendorModal = () => setIsVendorModalOpen(false);
  const filteredVendors = vendors?.filter((cat: any) =>
    cat?.name?.toLowerCase()?.includes(vendorSearchValue?.toLowerCase())
  );

  const selectedVendorMeals: Meal[] = vendors
    .filter((item: Vendor) => selectedVendor?.includes(item?.id as number))
    ?.reduce((acc, single: any) => acc.concat(single?.menu || []), []);

  const renderVendorList = () => (
    <>
      <PFTextField
        placeholder="Search Vendors"
        endIcon={<SearchIcon className="text-textColorGray500" />}
        value={vendorSearchValue}
        onChange={(e) => setVendorSearchValue(e.target.value)}
        className="mb-4"
      />
      <DataRenderer
        isLoading={isLoadingVendor}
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
                onClick={() => handleClickRadio(vendorItem)}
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
                    <Typography className="font-medium text-sm">
                      {vendorItem?.name || ""}
                    </Typography>
                  </div>
                }
                endItem={
                  <Link href={`/dashboard/vendor/${vendorItem?.id}`}>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="py1 px-2 bg-orange rounded-[32px]"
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
          </div>
        )}
      </DataRenderer>
    </>
  );

  return (
    <>
      <div className="flex md:flex-row gap-x-[28px] px-7 py-12 sm:px-4 sm:py-4 md:min-h-screen overflow-hidden">
        <div className="basis-[70%] sm:w-full sm:basis-full rounded-3xl bg-white py-5 sm:py-6 px-10 sm:px-4 flex flex-col gap-y-[20px] min-w-[370px] sm:min-w-[250px]">
          <div className="w-[169px] h-[56px] relative left-0">
            <LogoIcon className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-y-5 min-h-0">
            <div className="flex flex-row sm:flex-col items-start justify-between mb-2">
              <div className="flex flex-col items-start basis-[55%] gap-y-2">
                <Typography className="!font-cormorant font-bold text-2xl">
                  Create pantry
                </Typography>
                <Typography className="text-textColorGray500 text-xs font-medium">
                  Select your company&apos;s pantry of meals. Team members would
                  only able to select meals from the pantry you create
                </Typography>
              </div>
              <button
                className="hidden md:flex border border-solid border-otpBorder p-2 rounded-lg"
                onClick={openModal}
                aria-label="Open filter modal"
              >
                <FilterIcon className="text-textColorGray500" />
              </button>
            </div>
            <div
              className={`sm:flex-col  sm:gap-y-4 sm:bg-white md:p-4 sm:pt-0 sm:rounded-t-2xl sm:rounded-b-none sm:w-full sm:flex hidden gap-y-4 bg-white rounded-2xl w-full md:min-w-[260px]`}
            >
              <div className="sm:flex sm:items-center sm:gap-x-2 hidden">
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
                  aria-label="Open filter modal"
                >
                  <FilterIcon className="text-textColorGray500" />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <DataRenderer
                isLoading={isLoadingVendorPantries}
                isEmpty={!selectedVendorMeals?.length}
                renderEmpty={
                  <div className="bg-purple-50 w-full h-full flex flex-col sm:h-[calc(100vh-370px)] xs:h-[calc(100vh-385px)] items-center justify-center rounded-lg p-3">
                    <EmptyState className="h-40 w-40" />
                    <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                      No Meal.
                    </Typography>
                    <Typography className="text-center text-xs text-textColorGray500">
                      Select vendors to start viewing meals they offer.
                    </Typography>
                  </div>
                }
              >
                {() => (
                  <div className="bg-purple-50 p-3 md:p-4 flex flex-wrap gap-4 md:gap-6 justify-center md:justify-start items-center w-full h-[calc(100vh-380px)] xs:h-[calc(100vh-400px)] overflow-y-auto hide-scrollbar">
                    {selectedVendorMeals?.map((item: Meal, index: number) => (
                      <MealCard
                        key={index}
                        meal={item}
                        isSelected={selectedPastries?.some(
                          (p: any) => p.id === item.id
                        )}
                        onClick={handleClickPastries}
                      />
                    ))}
                  </div>
                )}
              </DataRenderer>
            </div>
          </div>
          <div className="mt-auto flex flex-row items-start justify-between text-sm font-semibold">
            <Link
              href={backLink}
              className="flex flex-row items-center justify-center"
              aria-label="Go back"
            >
              <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
              Back
            </Link>
            <button
              className="!h-8 bg-orange py-[6px] px-3 rounded-full text-white font-semibold text-xs"
              onClick={handleGoToReviewPantry}
              aria-label={`Review pantry with ${
                selectedPastries?.length || 0
              } items`}
            >
              Review pantry ({selectedPastries?.length || 0})
            </button>
          </div>
        </div>
        <div className="hidden md:flex md:flex-col gap-y-2 basis-[30%] bg-white rounded-3xl p-4 pt-8">
          <Box className="flex flex-col gap-y-1">
            <Typography className="font-semibold font-cormorant">
              Vendors
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Select a max from 3 vendors to your pantry
            </Typography>
          </Box>
          {renderVendorList()}
        </div>
      </div>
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
            Select a max from 3 vendors to your pantry
          </Typography>
        </div>
        {renderVendorList()}
      </PFModal>
      <VendorSelectFilter
        closeModal={closeModal}
        isOpen={isOpen}
        pfModalClassName="sm:left-0 sm:w-full overflow-y-auto hide-scrollbar"
        onFilter={(event) => setFilters(event || {})}
      />
    </>
  );
};

export default CreatePantry;

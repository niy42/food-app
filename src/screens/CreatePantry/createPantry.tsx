/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { PFBadge } from "@/components/PFBadge/pfBadge";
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
// import { vendorPantry } from "../DashboardPantry/dashboardPantry.constant";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import VendorSelectFilter from "@/components/VendorSelectFilter/vendorSelectFilter";
import MealHat from "@/assets/svg/chef-hat.svg";
import { DataRenderer } from "@/components/DataRenderer";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";

const CreatePantry = () => {
  const {
    selectedCategory,
    selectedPastries,
    handleClickCategories,
    isIdPresent,
    handleClickPastries,
    backLink,
    allPantryCategories,
    allPantry,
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
    //renderTags,
  } = useCreatePantry();
  console.log("Is loading vendor: ", isLoadingVendor);

  return (
    <>
      <div className="flex md:flex-row gap-x-[28px] px-7 py-12 sm:px-4 sm:py-4 min-h-screen">
        <div className="basis-[70%] sm:w-full sm:basis-full rounded-3xl bg-white py-5 sm:py-6 px-10 sm:px-4 flex flex-col gap-y-[20px] min-w-[370px] sm:min-w-[250px]">
          <div className="w-[169px] h-[56px] relative left-0">
            <LogoIcon className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-y-5 flex-1">
            <div className="flex flex-row sm:flex-col items-start justify-between">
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
              >
                <FilterIcon className="text-textColorGray500" />
              </button>
            </div>
            <div className="flex flex-row gap-x-3 w-full overflow-x-auto hide-scrollbar">
              {allPantryCategories.map((item: any, index: number) => (
                <PFBadge
                  className={`py-1 px-4 rounded-[40px] cursor-pointer ${
                    selectedCategory.id === item.id
                      ? "bg-badgeSecondary font-medium"
                      : "bg-textInitialGrey"
                  } text-xs `}
                  key={index}
                  onClick={() => handleClickCategories(item)}
                >
                  {item.name}
                </PFBadge>
              ))}
            </div>

            <div className="flex-1">
              <DataRenderer
                isLoading={isLoadingVendorPantries}
                // isEmpty
                renderEmpty={
                  <div className="bg-white w-full h-fll rounded-lg flex items-center justify-center">
                    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
                      <EmptyState className="h-[100px] w-[100px]" />
                      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                        No Pantry yet.
                      </Typography>
                      <Typography className=" text-center text-xs text-textColorGray500">
                        No meals under this category.
                      </Typography>
                    </div>
                  </div>
                }
              >
                {() => (
                  <div className="grid grid-cols-[repeat(4,_minmax(0,_1fr))] overflow-y-auto sm:grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[18px] w-[calc((4_*_min(1fr)+_8px*2)_+_8px)] sm:w-[calc((2_*_min(1fr)+_8px*2)_+_8px)] h-[calc(100vh-420px)] sm:h-[calc(100vh-420px)] hide-scrollbar">
                    {allPantry.map((item: any, index: number) => (
                      <div
                        className="flex flex-col gap-y-2 basis-[23%] sm:basis-[48%] flex-1"
                        key={index}
                      >
                        <div
                          className={`relative cursor-pointer ${
                            isIdPresent(item.id) &&
                            "border border-solid border-warning600"
                          } w-[155px] h-[115px] rounded-lg`}
                          onClick={() => handleClickPastries(item)}
                        >
                          {isIdPresent(item.id) ? (
                            <Checkbox className="absolute top-1 right-1 text-lg border border-solid border-white rounded-full" />
                          ) : (
                            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white " />
                          )}
                          <Image
                            src={item?.imageUrl || Pantry}
                            // src={Pantry}
                            alt="pantry-img"
                            className={`w-full h-full object-cover rounded-lg ${
                              !item?.isActive && "opacity-60 cursor-not-allowed"
                            }`}
                            width={100}
                            height={100}
                          />
                        </div>
                        <Typography
                          className={`font-medium text-sm mt-1 ${
                            !item?.isActive && "text-textColorGray500"
                          }`}
                        >
                          {item.name}
                        </Typography>
                        <Typography className="text-[9px] text-textColorGray500">
                          {item?.description}
                        </Typography>
                        <Box className="flex flex-row sm:flex-col  gap-2">
                          <Typography className="flex flex-row gap-x-2 items-center text-xs py-1 px-2 bg-textInitialGrey text-textColorGray500 rounded-lg">
                            <SpicyIcon />
                            Spicy
                          </Typography>
                          <Typography className="flex flex-row gap-x-2 items-center text-xs py-1 px-2 bg-textInitialGrey text-textColorGray500 rounded-lg">
                            {" "}
                            <VeganIcon />
                            Vegan
                          </Typography>
                          {/*{renderTags(item)*/}
                        </Box>
                        {item?.business?.name && (
                          <Typography className="flex flex-row gap-x-1 items-center text-textOrange500 text-[9px] font-medium">
                            <MealHat className="text-textOrange500" />{" "}
                            {item?.business?.name}
                          </Typography>
                        )}
                        <CashViewer
                          amount={item.price}
                          valueClassName="text-xs font-medium text-textColorGray500"
                          symbolClassName="text-xs font-medium text-textColorGray500"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </DataRenderer>
            </div>

            <div className="flex flex-row items-start mt-2 justify-between text-sm font-semibold">
              <Link
                href={backLink}
                className="flex flex-row items-center justify-center"
              >
                <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
                Back
              </Link>
              <button
                className="!h-8 bg-orange py-[6px] px-3 rounded-full text-white font-semibold text-xs"
                onClick={handleGoToReviewPantry}
              >
                Review pantry (
                {!!selectedPastries?.length ? selectedPastries?.length : 0})
              </button>
            </div>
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
          <PFTextField
            placeholder="Search Vendors"
            endIcon={<SearchIcon className="text-textColorGray500" />}
          />
          <DataRenderer
            isLoading={isLoadingVendor}
            isEmpty={!vendors?.length}
            emptyTitle="Vendors"
            emptySubTitle="No vendor found"
          >
            {() => (
              <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-197px)] overflow-y-auto hide-scrollbar">
                {vendors.map((vendorItem: any, index: number) => (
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
                      <button className="py-1 px-2 bg-orange  rounded-[32px]">
                        <Typography className="!text-[10px] text-white">
                          View
                        </Typography>
                      </button>
                    }
                    endClassName="self-center"
                    centerClassName="flex-1"
                  />
                ))}
              </div>
            )}
          </DataRenderer>
        </div>
      </div>
      <VendorSelectFilter
        closeModal={closeModal}
        isOpen={isOpen}
        onFilter={(event) => setFilters(event || {})}
      />
    </>
  );
};

export default CreatePantry;

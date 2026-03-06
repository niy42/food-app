/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { PFPlaceCard } from "@/components/PFPlaceCard/pfPlaceCard";
import EmptyState from "@/assets/svg/orders-empty.svg";
import EmptyPantryState from "@/assets/svg/myPantry-empty.svg";
import Calendar from "@/assets/svg/calendar-icon.svg";
import BackArrow from "@/assets/svg/back-arrow.svg";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { DataRenderer } from "@/components/DataRenderer";
import { useBackToPantry } from "./hooks/useBackToPantry";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import { useRouter } from "next/navigation";
import { Typography } from "@mui/material";
import CustomMealCard from "@/components/CustomMealCard/customMealCard";
import { formatDateWithString } from "@/utils/helpers";

const BacktoPantryPage = () => {
  const router = useRouter();
  const {
    vendorDetails: vendorData,
    vendorPantry,
    handleAddOrRemoveVendorPantry,
    isFetchingVendorData,
    isFetchingVendorMeals,
    deliverySchedule,
    paramsId,
    vendors,
  } = useBackToPantry();
  const vendorDetails = vendorData?.vendorDetails;
  const vendorItems = { vendorDetails, paramsId, vendors };

  // Pagination state
  const [currentPage, setPage] = useState(0);
  const [mealSearchValue, setMealSearchValue] = useState("");
  const rowsPerPage = 3;
  const totalItems = vendorPantry?.length || 0;

  // Calculate the slice of pantry items to display
  const startIndex = currentPage * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedItems = vendorPantry?.slice(startIndex, endIndex) || [];

  function toAmPm(timeStr: string) {
    if (!timeStr || timeStr === "0") return "Closed";

    const hour = parseInt(timeStr, 10);
    const suffix = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;

    return `${hour12} ${suffix}`;
  }

  const filteredVendorMeals = displayedItems?.filter((cat: any) =>
    cat?.name?.toLowerCase()?.includes(mealSearchValue?.toLowerCase())
  );

  return (
    <div className="relative md:h-[calc(100vh-140px)] bg-bgColor p-2 overflow-y-auto hide-scrollbar flex flex-col">
      {/* Header with PFPlaceCard */}
      <div
        onClick={router.back}
        className="flex gap-x-2 align-middle items-center justify-start mb-2 cursor-pointer "
      >
        <BackArrow className="h-4 w-4" />
        <button className="text-textColor !font-cormorant !font-bold !text-lg hover:underline">
          Back to pantry
        </button>
      </div>
      <div className="sm:h-[calc(100vh-150px)] sm:overflow-y-auto hide-scrollbar">
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 sm:w-full">
          <PFPlaceCard data={vendorItems} containerClassName="w-full" />
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-6 flex-1">
          {/* Meals Section */}
          <div className="basis-[70%] bg-white rounded-xl shadow p-4 ">
            <h3 className="!font-cormorant !text-xl !font-semibold mb-2">
              Meals from this Vendor
            </h3>
            <PFTextField
              placeholder="Search vendor meals"
              className="w-full"
              inputClasses="px-3 py-2 text-sm border border-gray-300 rounded-md"
              endIcon={<SearchIcon className="text-textColorGray500" />}
              value={mealSearchValue}
              onChange={(e) => {
                setMealSearchValue(e.target.value);
              }}
            />
            <div
              className={`sm:h-[365px] hide-scrollbar ${
                filteredVendorMeals.length >= 2 ? "sm:overflow-y-auto" : ""
              }`}
            >
              <DataRenderer
                isLoading={isFetchingVendorMeals}
                isEmpty={!displayedItems.length}
                renderEmpty={
                  <div className="w-full h-full flex flex-col items-center justify-center gap-y-4">
                    <EmptyPantryState className="w-40 h-40" />
                    <Typography className="text-xs font-medium">
                      No Meal from this vendor
                    </Typography>
                  </div>
                }
              >
                {() => (
                  <>
                    <div className="bg-purple-50 grid md:grid-cols-3 grid-cols-2 sm:grid-cols-1 gap-3 w-full auto-rows-fr p-2">
                      {filteredVendorMeals.map((item: any, index: number) => (
                        <div className="w-full" key={index}>
                          <CustomMealCard
                            containerClassName="flex-1"
                            key={index}
                            data={item}
                            isSelected={item?.isSelected}
                            cardActionAreaClasses="h-9 w-9 sm:h-12 sm:w-12 !rounded-full"
                            onClickButton={() => {
                              handleAddOrRemoveVendorPantry(
                                item?.id,
                                item?.isSelected
                              );
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="md:flex hidden justify-between items-center w-full">
                      <div className="mt-2 w-full">
                        <CustomPagination
                          count={Math.max(
                            1,
                            Math.ceil(totalItems / rowsPerPage)
                          )}
                          page={currentPage + 1}
                          onPageChange={(page) => setPage(page - 1)}
                          className="flex justify-between items-center"
                        />
                      </div>
                    </div>
                  </>
                )}
              </DataRenderer>
            </div>
          </div>

          {/* Sidebar */}
          <div className="basis-[30%] flex flex-col md:h-auto gap-6 sm:pb-6">
            {vendorData?.operating_hours ? (
              <div className="bg-white flex flex-col gap-y-3 rounded-xl shadow p-3 !font-cormorant">
                <h4 className="text-sm font-semibold mb-2">
                  Vendor Information
                </h4>
                <div className="text-sm flex flex-col gap-y-2">
                  <div className="flex items-center justify-start space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span className="font-semibold text-[#667085]">
                      Operational Days:
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 pl-5">
                    {deliverySchedule
                      ?.filter((schedule) => schedule?.is_open)
                      ?.map((item, index) => (
                        <div key={index} className="text-[#667085]">
                          {`${item?.day}: ${toAmPm(
                            `${item?.start_time}`
                          )} - ${toAmPm(`${item?.end_time}`)}`}
                        </div>
                      ))}
                  </div>
                  <span>{vendorData?.operating_hours}</span>
                </div>
              </div>
            ) : (
              ""
            )}
            <div className="bg-white rounded-xl h-auto shadow p-4 flex flex-col">
              <h4 className="text-sm font-semibold mb-2">Customer Reviews</h4>
              <div className="flex-1 flex items-start justify-start gap-x-2 !font-cormorant text-lg mb-5">
                <DataRenderer
                  isEmpty={!vendorData?.ratings?.length}
                  isLoading={isFetchingVendorData}
                  renderEmpty={
                    <div className="w-full flex flex-col items-center justify-center gap-y-4">
                      <EmptyState className="w-40 h-40" />
                      <Typography className="text-xs font-medium">
                        No Reviews from customers
                      </Typography>
                    </div>
                  }
                >
                  {() => (
                    <>
                      <div className="flex flex-col space-y-2 mb-6">
                        {vendorData?.ratings?.map((item: any) => (
                          <div key={item} className="mb-3">
                            <p className="text-sm">“{item?.comment}”</p>
                            <p className="text-xs text-gray-400">
                              - {item?.user?.first_name} ·{" "}
                              {formatDateWithString(item?.date)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </DataRenderer>
                {/* {Array.from({ length: 4 }).map((_, index) => (
                <Image key={index} src={Star} alt="star" className="h-4 w-4" />
              ))} */}
                {/* <span className="text-sm">4.5 out of 5</span> */}
              </div>

              {!!vendorData?.ratings?.length && (
                <button className="text-orange text-center text-sm hover:underline">
                  See more reviews
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacktoPantryPage;

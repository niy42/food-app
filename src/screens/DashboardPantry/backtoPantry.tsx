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

interface BacktoPantryPageProps {
  id: string;
}

const BacktoPantryPage: React.FC<BacktoPantryPageProps> = ({ id }) => {
  const router = useRouter();
  const {
    vendorDetails: vendorData,
    vendorPantry,
    handleAddOrRemoveVendorPantry,
    isFetchingVendorData,
    isFetchingVendorMeals,
  } = useBackToPantry({ id });
  const vendorDetails = vendorData?.vendorDetails;

  console.log(vendorDetails);

  // Pagination state
  const [currentPage, setPage] = useState(0);
  const rowsPerPage = 3;
  const totalItems = vendorPantry?.length || 0;

  // Calculate the slice of pantry items to display
  const startIndex = currentPage * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedItems = vendorPantry?.slice(startIndex, endIndex) || [];

  return (
    <div className="relative min-h-screen bg-bgColor p-2">
      {/* Header with PFPlaceCard */}
      <div
        onClick={router.back}
        className="flex gap-x-2 align-middle items-center justify-start mb-2 cursor-pointer "
      >
        <BackArrow className="h-4 w-4" />
        <button className="text-textColor !font-cormorant !font-bold !text-2xl hover:underline">
          Back to pantry
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <PFPlaceCard data={vendorDetails} containerClassName="w-full" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Meals Section */}
        <div className="basis-[70%] bg-white rounded-xl shadow p-4">
          <h3 className="!font-cormorant !text-xl !font-semibold mb-2">
            Meals from this Vendor
          </h3>
          <PFTextField
            placeholder="Search vendor meals"
            className="w-full"
            inputClasses="px-3 py-2 text-sm border border-gray-300 rounded-md"
            endIcon={<SearchIcon className="text-textColorGray500" />}
          />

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
                <div className="sm:hidden grid grid-cols-3 gap-3 w-full auto-rows-fr">
                  {displayedItems.map((item: any, index: number) => (
                    <div className="w-full" key={index}>
                      <CustomMealCard
                        containerClassName="flex-1"
                        key={index}
                        data={item}
                        isSelected={item?.isSelected}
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
                <div className="flex justify-between items-center w-full">
                  <div className="mt-2 w-full">
                    <CustomPagination
                      count={Math.max(1, Math.ceil(totalItems / rowsPerPage))}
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

        {/* Sidebar */}
        <div className="basis-[30%] flex flex-col gap-6">
          <div className="bg-white flex flex-col gap-y-3 rounded-xl shadow p-3 !font-cormorant">
            <h4 className="text-sm font-semibold mb-2">Vendor Information</h4>
            <div className="text-sm flex flex-col gap-y-2">
              <div className="flex items-center justify-start space-x-1">
                <Calendar className="h-3 w-3" />
                <span className="font-semibold">Operational Days:</span>
              </div>
              <span>{vendorData?.operating_hours}</span>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-4 flex-1 flex flex-col">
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
  );
};

export default BacktoPantryPage;

"use client";

import React, { useState, useCallback } from "react";
import Star from "@/assets/image/star.png";
import Image from "next/image";
import Link from "next/link";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";
import { PFPlaceCard } from "@/components/PFPlaceCard/pfPlaceCard";
import Box from "@/assets/svg/box-icon.svg";
import Calendar from "@/assets/svg/calendar-icon.svg";
import useDashboardMenu from "../DashboardMenu/hooks/useDashboardMenu";
import { Pagination, PaginationItem } from "@mui/material";
import classNames from "classnames";
import BackArrow from "@/assets/svg/back-arrow.svg";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { DataRenderer } from "@/components/DataRenderer";
import { useBackToPantry } from "./hooks/useBackToPantry";
interface BacktoPantryPageProps {
  setUserTabPantry: React.Dispatch<React.SetStateAction<number>>;
  id: string;
}

const BacktoPantryPage: React.FC<BacktoPantryPageProps> = ({
  setUserTabPantry,
  id,
}) => {
  const { pantry } = useDashboardMenu({
    setUserTabPantry,
  });

  const { vendorDetails } = useBackToPantry({ id });

  // Pagination state
  const [currentPage, setPage] = useState(0);
  const rowsPerPage = 3;
  const totalItems = pantry?.length || 0;
  const hasMore = (currentPage + 1) * rowsPerPage < totalItems;

  // Calculate the slice of pantry items to display
  const startIndex = currentPage * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedItems = pantry?.slice(startIndex, endIndex) || [];

  // Pagination handlers
  const handlePageChange = useCallback(
    (_: React.ChangeEvent<unknown>, page: number) => {
      if (page > currentPage + 1 && hasMore) {
        // Optional: Implement onLoadMore for fetching more data if needed
      }
      setPage(page - 1);
    },
    [currentPage, hasMore]
  );

  //   const renderPaginationItem = (item: any) => (
  //     <PaginationItem
  //       slots={{
  //         previous: () => "Previous",
  //         next: () => "Next",
  //       }}
  //       {...item}
  //       className={classNames("!rounded-0 !border-0 !border-none !h-10", {
  //         "!bg-sky-100 text-gray-800 !rounded-l-lg !w-20":
  //           item.type === "previous",
  //         "!bg-sky-100 !text-gray-800 rounded-r-lg !w-16": item.type === "next",
  //         "!bg-orange-100 !text-orange-600 !w-10": item.selected,
  //         "!bg-sky-100 text-gray-800 !w-10":
  //           item.type !== "previous" && item.type !== "next" && !item.selected,
  //       })}
  //     />
  //   );

  //   const getShowingInfo = () => {
  //     const start = startIndex + 1;
  //     const end = Math.min(endIndex, totalItems);
  //     return totalItems > 0
  //       ? `Showing ${start} to ${end} of ${totalItems} entries`
  //       : "No items to display";
  //   };

  // Static vendor data
  const vendorData = {
    vendor: {
      name: vendorDetails?.name,
      location: vendorDetails?.address,
      description:
        "Specializing in authentic Nigerian Cuisine with a modern twist. Enjoy flavors of home.",
      imageUrl: pantry?.src,
      rating: 5.5,
      reviews: 215,
      isVegetarian: true,
      isVegan: true,
      isHalal: true,
    },
  };

  return (
    <div className="relative min-h-screen bg-bgColor p-2">
      {/* Header with PFPlaceCard */}
      <Link href={DashboardRoutes.root}>
        <div className="flex gap-x-2 align-middle items-center justify-start mb-2 ">
          <BackArrow className="h-4 w-4" />
          <button className="text-textColor hover:underline">
            Back to pantry
          </button>
        </div>
      </Link>
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <PFPlaceCard data={vendorData} containerClassName="w-full" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Meals Section */}
        <div className="w-full bg-white rounded-xl shadow p-4">
          <h3 className="text-base font-semibold mb-2">
            Meals from this Vendor
          </h3>
          <PFTextField
            placeholder="Search Vendors"
            className="w-full"
            inputClasses="px-3 py-2 text-sm border border-gray-300 rounded-md"
            endIcon={<SearchIcon className="text-textColorGray500" />}
          />

          <DataRenderer isLoading={displayedItems.length ? false : true}>
            {() => (
              <>
                <div className="sm:hidden grid grid-cols-3 gap-3 w-full h-fit auto-rows-fr !min-w-[1000px]">
                  {displayedItems.map((item: string, index: number) => (
                    <div className="h-fit w-full" key={index}>
                      <PFMealDetailsCard
                        containerClassName="h-fit w-auto"
                        data={item}
                        setUserTabCheckout={setUserTabPantry}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-between items-center w-full">
                  {/*<span className="text-gray-600 text-sm">{getShowingInfo()}</span>*/}
                  <div className="mt-6 w-full">
                    <Pagination
                      count={Math.max(1, Math.ceil(totalItems / rowsPerPage))}
                      page={currentPage + 1}
                      onChange={handlePageChange}
                      renderItem={(item) => {
                        const baseClass =
                          "!rounded-0 !border-0 !border-none !h-10 text-sm font-medium";
                        const prevClass =
                          "!bg-sky-100 text-gray-800 !rounded-l-lg w-20 relative -left-[300px]";
                        const nextClass =
                          "!bg-sky-100 text-gray-800 !rounded-r-lg w-20 relative -right-[300px]";
                        const selectedClass =
                          "!bg-orange-100 text-orange-600 w-10";
                        const defaultClass = "!bg-sky-100 text-gray-800 w-10";

                        return (
                          <PaginationItem
                            slots={{
                              previous: () => "Previous",
                              next: () => "Next",
                            }}
                            {...item}
                            className={classNames(baseClass, {
                              [prevClass]: item.type === "previous",
                              [nextClass]: item.type === "next",
                              [selectedClass]: item.selected,
                              [defaultClass]:
                                item.type !== "previous" &&
                                item.type !== "next" &&
                                !item.selected,
                            })}
                          />
                        );
                      }}
                      className="flex justify-center items-center"
                      sx={{
                        "& .MuiPagination-ul": {
                          justifyContent: "center",
                          position: "relative",
                          gap: 1.5,
                        },
                      }}
                    />
                  </div>
                </div>
              </>
            )}
          </DataRenderer>
        </div>

        {/* Sidebar */}
        <div className="w-full flex flex-col gap-6">
          <div className="bg-white flex flex-col gap-y-3 rounded-xl shadow p-3 !font-cormorant">
            <h4 className="text-sm font-semibold mb-2">Vendor Information</h4>
            <div className="text-sm flex flex-col gap-y-2">
              <div className="flex items-center justify-start space-x-1">
                <Calendar className="h-3 w-3" />
                <span className="font-semibold">Operational Days:</span>
              </div>
              <span>Mon - Fri: 8am - 6pm</span>
            </div>
            <p className="text-sm flex flex-col gap-y-2">
              <div className="flex items-center justify-start space-x-1">
                <Box className="h-3 w-3" />
                <span className="font-semibold">Packaging:</span>
              </div>
              <span>Eco-friendly, biodegradable containers</span>
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <h4 className="text-sm font-semibold mb-2">Customer Reviews</h4>
            <div className="flex items-center justify-start gap-x-2 !font-cormorant text-lg mb-5">
              {Array.from({ length: 4 }).map((_, index) => (
                <Image key={index} src={Star} alt="star" className="h-4 w-4" />
              ))}
              <span className="text-sm">4.5 out of 5</span>
            </div>
            <div className="flex flex-col space-y-2 mb-6">
              {[1, 2].map((review) => (
                <div key={review} className="mb-3">
                  <p className="text-sm">“Delicious and filling!”</p>
                  <p className="text-xs text-gray-400">
                    - Cowrywise · #0001 · 06 April, 2025
                  </p>
                </div>
              ))}
            </div>
            <button className="relative left-1/2 -translate-x-1/2 text-orange text-center text-sm hover:underline">
              See more reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacktoPantryPage;

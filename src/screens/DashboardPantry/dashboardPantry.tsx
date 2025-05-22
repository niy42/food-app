/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import React from "react";
import FilterIcon from "@/assets/svg/filter-empty.svg";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Image from "next/image";
import Review from "@/assets/image/meal-review.jpg";
import Checkbox from "@/assets/svg/Checkbox.svg";
import SearchIcon from "@/assets/svg/searchIcon.svg";
import { PFButton } from "@/components/PFButton";
import VendorSelectFilter from "@/components/VendorSelectFilter/vendorSelectFilter";
import useDashboardPantry from "./hooks/useDashboardPantry";
// import { vendorPantry } from "./dashboardPantry.constant";
import SuccessfulPantryModal from "@/components/SuccessfulPantryModal/successfulPantryModal";
import EmptyState from "@/assets/svg/orders-empty.svg";
import PantryEmptyState from "@/assets/svg/myPantry-empty.svg";
import { DataRenderer } from "@/components/DataRenderer";
import { PFMealDetailsCard } from "@/components/PFMealDetailsCard/pfMealDetailsCard";

const DashboardPantry = () => {
  const {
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
  } = useDashboardPantry();

  return (
    <>
      <div className="flex flex-row gap-x-5 w-full h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)]">
        <div className="flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl w-[260px]">
          <div className="flex flex-col gap-y-2">
            <Typography className="!font-cormorant font-bold">
              Vendors
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Select a max from 3 vendors to your pantry
            </Typography>
          </div>
          <PFTextField
            placeholder="Search Vendors"
            endIcon={<SearchIcon className="text-textColorGray500" />}
          />
          <DataRenderer isLoading={isLoadingVendors}>
            {() => (
              <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-306px)] overflow-y-auto hide-scrollbar">
                {vendors.map((vendorItem: any, index) => (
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
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="py-1 px-2 bg-orange  rounded-[32px]"
                      >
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

        <div className="bg-white flex-1 py-6 px-7 rounded-2xl flex flex-col gap-y-6">
          <div className="flex flex-row items-center justify-between">
            <Typography className="!font-cormorant font-bold">
              Select Dishes For Your Pantry
            </Typography>
            <div>
              <button
                className="border border-solid border-otpBorder p-2 rounded-lg"
                onClick={openModal}
              >
                <FilterIcon className="text-textColorGray500" />
              </button>
            </div>
          </div>

          <DataRenderer
            isLoading={isLoadingVendorPantries}
            isEmpty={!vendorMeals.length}
            renderEmpty={
              <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center">
                <EmptyState className="w-40 h-40" />
                <Typography className="text-sm font-medium">
                  No Vendor Selected
                </Typography>
              </div>
            }
          >
            {() => (
              <div className="grid sm:grid-cols-[repeat(1,_minmax(0,_1fr))] grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[18px] sm:w-[calc((2_*_min(1fr)+_16px*2)_+_16px)] w-[calc((3_*_min(1fr)+_16px*2)_+_16px)] h-[calc(100vh-256px)] overflow-y-auto hide-scrollbar">
                {vendorMeals.map((meal: any, index: number) => (
                  <PFMealDetailsCard
                    containerClassName="flex-1 h-[300px]"
                    key={index}
                    pantryItem={meal}
                    isSelected={
                      !!(selectedMeal || [])
                        .map((item: any) => item.id)
                        .includes(meal.id)
                    }
                    setUserTabCheckout={() => {}}
                    onSelect={() => {
                      handleSelectedMeal(meal);
                    }}
                  />
                ))}
              </div>
            )}
          </DataRenderer>
        </div>
        <div className="w-[285px] flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl">
          <Typography className="!font-cormorant font-bold">
            My pantry
          </Typography>
          <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-285px)] overflow-y-auto hide-scrollbar">
            {!!selectedMeal.length ? (
              selectedMeal.map((item: any, index: number) => (
                <PFMenuItem
                  key={index}
                  className="!p-0"
                  // onClick={() => handleToggleMenu(item)}
                  menuItemClassName="flex flex-row gap-x-4 border border-solid border-textInitialGrey rounded-lg !px-2"
                  startItem={
                    <Image
                      src={item?.imageUrl || Review}
                      alt="review-img"
                      className="!w-7 !h-7 object-cover rounded"
                      width={100}
                      height={100}
                    />
                  }
                  centerItem={
                    <Typography className="font-medium text-sm">
                      {item?.name || ""}
                    </Typography>
                  }
                  endClassName="self-start"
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
          <PFButton
            loading={isSaving}
            className="!h-11"
            onClick={onSaveChanges}
          >
            Save changes
          </PFButton>
        </div>
      </div>
      <VendorSelectFilter
        closeModal={closeModal}
        onFilter={(event) => setFilters(event || {})}
        isOpen={isOpen}
      />
      <SuccessfulPantryModal
        isOpen={isSuccessOpen}
        onClose={closeSuccessModal}
      />
    </>
  );
};

export default DashboardPantry;

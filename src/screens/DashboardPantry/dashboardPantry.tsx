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
import { PFDropdown } from "@/components/PFDropdown";
import SelectiveMealCard from "@/components/SelectiveMealCard/selectiveMealCard";
import VendorSelectFilter from "@/components/VendorSelectFilter/vendorSelectFilter";
import useDashboardPantry from "./hooks/useDashboardPantry";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import Check from "@/assets/svg/check.svg";
import { vendorPantry } from "./dashboardPantry.constant";
import SuccessfulPantryModal from "@/components/SuccessfulPantryModal/successfulPantryModal";
import EmptyState from "@/assets/svg/orders-empty.svg";
import PantryEmptyState from "@/assets/svg/myPantry-empty.svg";

const DashboardPantry = () => {
  const {
    openModal,
    closeModal,
    isOpen,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
    handleClickRadio,
    selectedVendor,
    vendorMeals,
    handleSelectedMeal,
    selectedMeal,
    openSuccessModal,
    closeSuccessModal,
    isSuccessOpen,
  } = useDashboardPantry();

  return (
    <>
      <div className="flex flex-row gap-x-5 w-full h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)]">
        <div className="flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl w-[285px]">
          <div className="flex flex-col gap-y-2">
            <Typography className="!font-cormorant font-bold">
              Vendors
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Select a max from 3 vendors to your pantry
            </Typography>
          </div>
          <div className="flex flex-row gap-x-2">
            <PFTextField
              placeholder="Search Vendors"
              endIcon={<SearchIcon className="text-textColorGray500" />}
            />
            <button
              className="border border-solid border-otpBorder p-2 rounded-lg"
              onClick={openModal}
            >
              <FilterIcon className="text-textColorGray500" />
            </button>
          </div>
          <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-306px)] overflow-y-auto hide-scrollbar">
            {vendorPantry.map((vendorItem, index) => (
              <PFMenuItem
                key={index}
                className="!p-0"
                onClick={() => handleClickRadio(vendorItem)}
                menuItemClassName={`flex flex-row gap-x-4 border border-solid ${
                  !selectedVendor.includes(vendorItem.id)
                    ? "border-textInitialGrey"
                    : "border-orange"
                } rounded-lg !px-2`}
                startItem={
                  <div className="flex flex-row gap-x-4 items-center">
                    {selectedVendor.includes(vendorItem.id) ? (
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
        </div>

        <div className="bg-white flex-1 py-6 px-7 rounded-2xl flex flex-col gap-y-6">
          <div className="flex flex-row items-center justify-between">
            <Typography className="!font-cormorant font-bold">
              Select Dishes For Your Pantry
            </Typography>
            <div>
              <PFDropdown
                options={options.map((item) => ({
                  ...item,
                  endIcon:
                    selectedPlan.value === item.value ? <Check /> : <span />,
                }))}
                isForm
                alignDialog={alignDialog}
                textFieldProps={textFieldProps}
                offset={offset}
                onSelect={onSelect}
                itemClassName="!p-0"
                itemTextClassName="text-sm font-medium"
                value={selectedPlan}
              />
            </div>
          </div>
          {!!vendorMeals.length ? (
            <div className="grid sm:grid-cols-[repeat(2,_minmax(0,_1fr))] grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[18px] sm:w-[calc((2_*_min(1fr)+_16px*2)_+_16px)] w-[calc((3_*_min(1fr)+_16px*2)_+_16px)] h-[calc(100vh-256px)] overflow-y-auto hide-scrollbar">
              {vendorMeals.map((meal: any, index: number) => (
                <SelectiveMealCard
                  key={index}
                  meal={meal}
                  handleSelectedMeal={handleSelectedMeal}
                  selectedMeal={selectedMeal}
                />
              ))}
            </div>
          ) : (
            <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center">
              <EmptyState className="w-40 h-40" />
              <Typography className="text-sm font-medium">
                No Vendor Selected
              </Typography>
            </div>
          )}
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
                      src={Review}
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
          <PFButton className="!h-11" onClick={openSuccessModal}>
            Save changes
          </PFButton>
        </div>
      </div>
      <VendorSelectFilter closeModal={closeModal} isOpen={isOpen} />
      <SuccessfulPantryModal
        isOpen={isSuccessOpen}
        onClose={closeSuccessModal}
      />
    </>
  );
};

export default DashboardPantry;

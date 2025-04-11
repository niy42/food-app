import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Radio, RadioGroup, Typography } from "@mui/material";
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
  } = useDashboardPantry();

  return (
    <>
      <div className="flex flex-row gap-x-8 w-full h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)]">
        <div className="flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl">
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
              endIcon={<SearchIcon className="text-textColorGray500" />}
            />
            <button
              className="border border-solid border-otpBorder p-2 rounded-lg"
              onClick={openModal}
            >
              <FilterIcon className="text-textColorGray500" />
            </button>
          </div>
          <RadioGroup>
            <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-306px)] overflow-y-auto hide-scrollbar">
              {["", "", "", "", "", "", ""].map((_, index) => (
                <PFMenuItem
                  key={index}
                  className="!p-0"
                  // onClick={() => handleToggleMenu(item)}
                  menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg !px-2"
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
                      {/* {item?.name || ""} */}
                      Meal name
                    </Typography>
                  }
                  endItem={
                    <Radio
                      // checked={
                      //   !!selectedBusinessPantry
                      //     .map((bizPantry: any) => bizPantry.id)
                      //     .includes(item.id)
                      // }
                      checkedIcon={<Checkbox />}
                      icon={
                        <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                      }
                    />
                  }
                  endClassName="self-start"
                  centerClassName="flex-1"
                />
              ))}
            </div>
          </RadioGroup>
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
                value={selectedPlan}
              />
            </div>
          </div>
          <div className="grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[18px] w-[calc((3_*_min(1fr)+_16px*2)_+_16px)] h-[calc(100vh-256px)] overflow-y-auto hide-scrollbar">
            {["", "", "", ""].map((_, index) => (
              <SelectiveMealCard key={index} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-y-4 bg-white p-4 pt-4 rounded-2xl">
          <Typography className="!font-cormorant font-bold">
            My pantry
          </Typography>
          <RadioGroup>
            <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-285px)] overflow-y-auto hide-scrollbar">
              {["", "", "", "", "", "", ""].map((_, index) => (
                <PFMenuItem
                  key={index}
                  className="!p-0"
                  // onClick={() => handleToggleMenu(item)}
                  menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg !px-2"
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
                      {/* {item?.name || ""} */}
                      Meal name
                    </Typography>
                  }
                  endItem={
                    <Radio
                      // checked={
                      //   !!selectedBusinessPantry
                      //     .map((bizPantry: any) => bizPantry.id)
                      //     .includes(item.id)
                      // }
                      checkedIcon={<Checkbox />}
                      icon={
                        <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                      }
                    />
                  }
                  endClassName="self-start"
                  centerClassName="flex-1"
                />
              ))}
            </div>
          </RadioGroup>
          <PFButton className="!h-11">Save changes</PFButton>
        </div>
      </div>
      <VendorSelectFilter closeModal={closeModal} isOpen={isOpen} />
    </>
  );
};

export default DashboardPantry;

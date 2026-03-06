/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { PFButton } from "@/components/PFButton";
import { PFDropdown } from "@/components/PFDropdown";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Radio, RadioGroup, Typography } from "@mui/material";
// import React, { useRef } from "react";
import Checkbox from "@/assets/svg/Checkbox.svg";
import Review from "@/assets/image/meal-review.jpg";
// import { motion } from "framer-motion";
import Image from "next/image";
import useSettingPantry from "./hooks/useSettingPantry";
import Check from "@/assets/svg/check.svg";
// import { CashViewer } from "@/components/CashViewer";
// import Pantry from "@/assets/image/defaultPantry.jpg";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import DeleteIcon from "@/assets/svg/trash-2.svg";
import { PFModal } from "@/components/PFModal";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import useUser from "@/utils/useUser";
import EmptyState from "@/assets/svg/myPantry-empty.svg";
import OrdersEmptyState from "@/assets/svg/orders-empty.svg";
import { capitalizeFirstLetter } from "@/utils/helpers";
import CustomMealCard from "@/components/CustomMealCard/customMealCard";
import { useDragScroll } from "./hooks/useDragScroll";

const SettingPantry = () => {
  const { ref, onMouseDown } = useDragScroll();
  const {
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    selectedPlan,
    options,
    isDeleteModalOpen,
    // openModal,
    closeModal,
    pantry,
    openPantryModal,
    handleDeletePantry,
    selectedPantry,
    userPantry,
    handleToggleMenu,
    selectedBusinessPantry,
    handleAddToUserPantry,
    isPantryLoading,
    showRightArrow,
    showLeftArrow,
  } = useSettingPantry(ref);
  const { isAdmin, business } = useUser();

  return (
    <>
      <div className="w-full h-[calc(100vh-156px)] sm:h-[calc(100vh-200px)] sm:overflow-y-auto hide-scrollbar flex flex-row sm:flex-col gap-x-6 sm:gap-y-3">
        <div className="flex flex-col p-3 md:gap-y-[18px] basis-[65%] sm:basis-[50%] sm:py-3 bg-white rounded-2xl min-w-0 md:w-72">
          <div className="p-4 flex flex-row items-center justify-between sm:items-start">
            <Typography className="font-bold !font-cormorant">
              {isAdmin
                ? `${capitalizeFirstLetter(business?.name || "")}'s menu`
                : "My pantry"}
            </Typography>
            <PFButton
              className="sm:w-[15px] sm:text-xs"
              onClick={handleAddToUserPantry}
              loading={isPantryLoading}
            >
              Save {isAdmin && "changes"}
            </PFButton>
          </div>

          <div className="bg-purple-50 flex sm:h-96 sm:flex-col justify-center md:justify-start items-center rounded-lg w-full max-w-full overflow-hidden sm:overflow-y-auto hide-scrollbar scroll-smooth snap-x snap-mandatory p-3 relative">
            {/* Left Arrow Button */}
            {userPantry?.length > 1 && showLeftArrow && (
              <button
                onClick={() => {
                  ref.current?.scrollBy({ left: -300, behavior: "smooth" });
                }}
                className="absolute sm:hidden left-2 top-1/2 transform -translate-y-1/2 bg-gray-600 text-white rounded-full p-2 hover:bg-gray-700 focus:outline-none animate-pulse z-10"
                aria-label="Scroll left"
              >
                <ArrowLeftIcon style={{ fontSize: "24px" }} />
              </button>
            )}

            {/* Right Arrow Button */}
            {userPantry?.length > 1 && showRightArrow && (
              <button
                onClick={() => {
                  ref.current?.scrollBy({ left: 300, behavior: "smooth" });
                }}
                className="absolute sm:hidden right-2 top-1/2 transform -translate-y-1/2 bg-gray-600 text-white rounded-full p-2 hover:bg-gray-700 focus:outline-none animate-pulse z-10"
                aria-label="Scroll right"
              >
                <ArrowRightIcon style={{ fontSize: "24px" }} />
              </button>
            )}

            {userPantry && userPantry?.length ? (
              <div
                ref={ref}
                onMouseDown={onMouseDown}
                className="overflow-x-auto whitespace-nowrap sm:overflow-y-auto hide-scrollbar cursor-grab scroll-smooth snap-x snap-mandatory"
              >
                <div className="flex flex-row sm:flex-col gap-[18px]">
                  {userPantry?.map((item: any, index: number) => (
                    <div key={index} className="flex-shrink-0 w-[288px]">
                      <CustomMealCard
                        data={item}
                        onClickButton={() => openPantryModal(item)}
                        cardActionAreaClasses="md:h-8 md:w-8"
                        customActionIcon={
                          <DeleteIcon className="text-white h-5 w-5" />
                        }
                        isActionable={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                <EmptyState className="w-[150px] h-[150px] sm:w-[80px] sm:h-[80px]" />
                <Typography className="text-lg !font-cormorant font-bold items-center sm:text-center">
                  No meals in your pantry
                </Typography>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-y-2 basis-[35%] sm:basis-[50%] bg-white rounded-2xl py-4 px-3">
          <Typography className="font-bold !font-cormorant">
            {isAdmin
              ? "Pocketfood pantry"
              : `${capitalizeFirstLetter(business?.name || "")}'s menu`}
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            Make edits to your pantry meals
          </Typography>
          {isAdmin && (
            <PFDropdown
              options={options?.map((item) => ({
                ...item,
                endIcon:
                  selectedPlan?.value === item?.value ? <Check /> : <span />,
              }))}
              isForm
              alignDialog={alignDialog}
              textFieldProps={textFieldProps}
              offset={offset}
              onSelect={onSelect}
              itemClassName="!p-0"
              itemTextClassName="text-xs font-medium text-textSecondaryGrey"
              value={selectedPlan}
            />
          )}
          <RadioGroup>
            <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-292px)] sm:h-[150px] overflow-y-auto hide-scrollbar">
              {pantry && !!pantry?.length ? (
                pantry?.map((item: any, index: number) => (
                  <PFMenuItem
                    key={index}
                    className="!p-0"
                    onClick={() => handleToggleMenu(item)}
                    menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg !px-2"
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
                    endItem={
                      <Radio
                        checked={
                          !!selectedBusinessPantry
                            ?.map((bizPantry: any) => bizPantry?.id)
                            ?.includes(item?.id)
                        }
                        checkedIcon={<Checkbox />}
                        icon={
                          <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                        }
                      />
                    }
                    endClassName="self-start"
                    centerClassName="flex-1"
                  />
                ))
              ) : (
                <div className="h-full w-full flex flex-col gap-y-3 items-center justify-center">
                  <OrdersEmptyState className="w-[100px] h-[100px]" />
                  <Typography className="text-xs text-textColorGray500 font-medium text-center">
                    No meals under this category
                  </Typography>
                </div>
              )}
            </div>
          </RadioGroup>
        </div>
      </div>
      <PFModal
        isOpen={isDeleteModalOpen}
        onClose={closeModal}
        className="rounded-2xl w-[400px]"
      >
        <div className="flex flex-col gap-y-6">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-y-1">
              <Typography className="font-bold !font-cormorant">
                Remove meal from pantry
              </Typography>
              <Typography className="text-xs text-textColorGray500">
                Are you sure you want to remove{" "}
                <span className="font-medium">
                  {selectedPantry?.name || ""}
                </span>{" "}
                from the pantry?
              </Typography>
            </div>
            <CancelIcon onClick={closeModal} />
          </div>
          <div className="flex flex-row gap-x-2">
            <button
              className="flex-1 border border-solid border-otpBorder rounded-full font-semibold text-xs py-[5px] px-3"
              onClick={handleDeletePantry}
            >
              Yes, remove
            </button>
            <button
              className="flex-1 font-semibold text-xs text-white bg-orange rounded-full py-[5px] px-3"
              onClick={closeModal}
            >
              No, keep meal
            </button>
          </div>
        </div>
      </PFModal>
    </>
  );
};

export default SettingPantry;

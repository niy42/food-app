/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { PFButton } from "@/components/PFButton";
import { PFDropdown } from "@/components/PFDropdown";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Radio, RadioGroup, Typography } from "@mui/material";
import React from "react";
import Checkbox from "@/assets/svg/Checkbox.svg";
import Review from "@/assets/image/meal-review.jpg";
import DefaultImage from "@/assets/image/pf-default.jpg";
import Image from "next/image";
import useSettingPantry from "./hooks/useSettingPantry";
import Check from "@/assets/svg/check.svg";
import { CashViewer } from "@/components/CashViewer";
import Pantry from "@/assets/image/defaultPantry.jpg";
import DeleteIcon from "@/assets/svg/trash-2.svg";
import { PFModal } from "@/components/PFModal";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import useUser from "@/utils/useUser";
import EmptyState from "@/assets/svg/myPantry-empty.svg";
import OrdersEmptyState from "@/assets/svg/orders-empty.svg";
import { capitalizeFirstLetter } from "@/utils/helpers";

const SettingPantry = () => {
  const {
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    selectedPlan,
    options,
    isDeleteModalOpen,
    openModal,
    closeModal,
    pantry,
    openPantryModal,
    handleDeletePantry,
    selectedPantry,
    userPantry,
    handleToggleMenu,
    selectedBusinessPantry,
  } = useSettingPantry();
  const { isAdmin, business, isEmployee } = useUser();

  return (
    <>
      <div className="w-full h-full flex flex-row sm:flex-col gap-x-6 sm:gap-y-3">
        <div className="flex flex-col gap-y-[18px] basis-[65%] sm:basis-[50%] bg-white rounded-2xl">
          <div className="p-4 sm:p-2 flex flex-row items-center justify-between sm:items-start sm:gap-y-2">
            <Typography className="font-bold !font-cormorant">
              {isAdmin ? "Pocketfood" : "My"} pantry
            </Typography>
            <PFButton className="sm:w-[15px] sm:text-xs">
              Save {isAdmin && "changes"}
            </PFButton>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] sm:grid-cols-[repeat(auto-fit,minmax(80px,1fr))] px-5 gap-3 overflow-y-auto h-[calc(100vh-265px)] sm:max-h-[280px] hide-scrollbar">
            <>
              {isAdmin ? (
                <>
                  {pantry && !!pantry?.length ? (
                    pantry.map(
                      (
                        { pantryItem: item }: { pantryItem: any },
                        index: number
                      ) => (
                        <div className="flex flex-col gap-y-2" key={index}>
                          <div className="relative aspect-square">
                            <Image
                              src={item?.imageUrl || DefaultImage}
                              alt="pantry-img"
                              className="w-full h-full object-cover rounded-lg"
                              width={150}
                              height={150}
                            />
                            <button
                              className="absolute rounded-full top-1 right-1 h-7 w-7 flex items-center justify-center bg-white"
                              onClick={() => openPantryModal(item)}
                            >
                              <DeleteIcon className="text-trashRed" />
                            </button>
                          </div>
                          <div className="flex flex-col gap-y-1">
                            <Typography className="text-sm font-medium">
                              {item?.name}
                            </Typography>
                            <CashViewer
                              amount={item?.price}
                              symbolClassName="text-textColorGray500 text-xs font-medium"
                              valueClassName="text-textColorGray500 text-xs font-medium"
                            />
                          </div>
                        </div>
                      )
                    )
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                      <EmptyState className="w-[150px] h-[150px] sm:w-[80px] sm:h-[80px]" />
                      <Typography className="text-lg !font-cormorant font-bold items-center sm:text-center">
                        No meals in your pantry
                      </Typography>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {userPantry && !!userPantry?.length ? (
                    userPantry.map(
                      (
                        { pantryItem: item }: { pantryItem: any },
                        index: number
                      ) => (
                        <div className="flex flex-col gap-y-2" key={index}>
                          <div className="relative aspect-square">
                            <Image
                              src={item?.imageUrl || DefaultImage}
                              alt="pantry-img"
                              className="w-full h-full object-cover rounded-lg"
                              width={150}
                              height={150}
                            />
                            <button
                              className="absolute rounded-full top-1 right-1 h-7 w-7 flex items-center justify-center bg-white"
                              onClick={() => openPantryModal(item)}
                            >
                              <DeleteIcon className="text-trashRed" />
                            </button>
                          </div>
                          <div className="flex flex-col gap-y-1">
                            <Typography className="text-sm font-medium">
                              {item?.name}
                            </Typography>
                            <CashViewer
                              amount={item?.price}
                              symbolClassName="text-textColorGray500 text-xs font-medium"
                              valueClassName="text-textColorGray500 text-xs font-medium"
                            />
                          </div>
                        </div>
                      )
                    )
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                      <EmptyState className="w-[150px] h-[150px] sm:w-[80px] sm:h-[80px]" />
                      <Typography className="text-lg !font-cormorant font-bold items-center sm:text-center">
                        No meals in your pantry
                      </Typography>
                    </div>
                  )}
                </>
              )}
            </>
          </div>
        </div>
        <div className="flex flex-col gap-y-2 basis-[35%] sm:basis-[50%] bg-white rounded-2xl py-4 px-3">
          <Typography className="font-bold !font-cormorant">
            {`${capitalizeFirstLetter(business?.name || "")}'s`} menu
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            Make edits to your pantry meals
          </Typography>
          {isAdmin && (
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
              itemTextClassName="text-xs font-medium text-textSecondaryGrey"
              value={selectedPlan}
            />
          )}
          <RadioGroup>
            <div className="flex flex-col no-wrap gap-y-2 h-[calc(100vh-292px)] sm:h-[150px] overflow-y-auto hide-scrollbar">
              {pantry && !!pantry?.length ? (
                pantry.map((item: any, index: number) => (
                  <PFMenuItem
                    key={index}
                    className="!p-0"
                    onClick={() => handleToggleMenu(item)}
                    menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg !px-2"
                    startItem={
                      <Image
                        src={item?.pantryItem?.imageUrl || Review}
                        alt="review-img"
                        className="!w-7 !h-7 object-cover rounded"
                        width={100}
                        height={100}
                      />
                    }
                    centerItem={
                      <Typography className="font-medium text-sm">
                        {item?.pantryItem?.name || ""}
                      </Typography>
                    }
                    endItem={
                      <Radio
                        checked={
                          !!selectedBusinessPantry
                            .map((bizPantry: any) => bizPantry.id)
                            .includes(item.id)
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

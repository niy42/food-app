/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";
import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import DefaultImage from "@/assets/image/image.png";
import { PFDropdown } from "@/components/PFDropdown";
import EmptyState from "@/assets/svg/orders-empty.svg";
import PlusIcon from "@/assets/svg/plus.svg";
import CloseIcon from "@/assets/svg/closeIcon.svg";
import { TIME_PERIODS } from "@/constants";
import useMealSchedule from "./hooks/useMealSchedules";

const MealSchedule = () => {
  const {
    dayOptions,
    // timeOptions,
    dayTextfieldProps,
    timeTextfieldProps,
    onDaySelect,
    onTimeSelect,
    handleUpdateMealSchedule,
    isLoading,
    customMealSchedule,
    handleAddSchedule,
    handleRemoveScheduleDropdown,
    businessSchedule,
  } = useMealSchedule();

  return (
    <div className="w-full h-full flex flex-col gap-y-6 bg-white rounded-2xl p-4 sm:p-0">
      <div className="flex flex-row items-center justify-between sm:p-2">
        <Typography className="font-bold !font-cormorant">
          Meal Schedule
        </Typography>
        <PFButton loading={isLoading} onClick={handleUpdateMealSchedule}>
          Save
        </PFButton>
      </div>
      <div className="flex flex-row flex-wrap gap-3 sm:h-[calc(100vh-262px)] sm:overflow-y-auto sm:hide-scrollbar">
        {customMealSchedule && !!customMealSchedule?.length ? (
          <>
            {customMealSchedule.map((item: any) => (
              <div
                className="p-2 basis-[48%] flex flex-col gap-y-3 rounded border border-solid border-textInitialGrey sm:border-0 sm:basis-[100%]"
                key={item.id}
              >
                <div className="flex flex-row gap-x-2">
                  <Image
                    src={item?.image || DefaultImage}
                    alt="defaultPantry"
                    className="w-8 h-8 rounded-lg"
                    width={100}
                    height={100}
                  />
                  <Typography className="text-sm font-medium sm:text-xs sm:font-normal">
                    {item?.name || ""}
                  </Typography>
                </div>
                {item.schedule?.map((itemSchedule: any) => (
                  <div
                    key={`${item.id}-${itemSchedule.id}`}
                    className="flex flex-row gap-x-2 items-center justify-start"
                  >
                    <div className="flex-1 flex flex-row gap-x-2">
                      {dayOptions && (
                        <PFDropdown
                          options={dayOptions}
                          disabled={dayOptions.length === 0}
                          isForm
                          textFieldProps={{
                            ...dayTextfieldProps,
                            value: itemSchedule?.day?.name,
                          }}
                          onSelect={(value) =>
                            onDaySelect(value, item, itemSchedule)
                          }
                        />
                      )}
                      <PFDropdown
                        options={TIME_PERIODS}
                        isForm
                        textFieldProps={{
                          ...timeTextfieldProps,
                          value: itemSchedule?.time?.name,
                        }}
                        onSelect={(value) =>
                          onTimeSelect(value, item, itemSchedule)
                        }
                        itemTextClassName="text-xs"
                        value={itemSchedule.time}
                      />
                    </div>
                    <CloseIcon
                      onClick={() =>
                        handleRemoveScheduleDropdown(item, itemSchedule)
                      }
                    />
                  </div>
                ))}
                <button
                  className="flex flex-row gap-x-1 items-center justify-start rounded border border-solid border-red text-xs text-left p-2 w-[130px]"
                  onClick={() => handleAddSchedule(item)}
                >
                  <PlusIcon /> Add schedule
                </button>
              </div>
            ))}
          </>
        ) : (
          <div className="bg-white w-full h-[calc(100vh-200px)] rounded-lg flex items-center justify-center">
            <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
              <EmptyState className="h-[100px] w-[100px]" />
              <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                No Meal schedule yet.
              </Typography>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealSchedule;

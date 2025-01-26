/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import DefaultImage from "@/assets/image/image.png";
import { PFDropdown } from "@/components/PFDropdown";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import EmptyState from "@/assets/svg/orders-empty.svg";
import { useRouter } from "next/navigation";
import {
  getUserPantry,
  ScheduleUserPantry,
  scheduleUserPantry,
} from "@/service/user.profile.service";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { appendQueryParams } from "@/utils/utils";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import { capitalizeFirstLetter } from "@/utils/helpers";
import { useToast } from "@/utils/useToast";

const MealSchedule = () => {
  const router = useRouter();
  const [userPantry, setUserPantry] = useState([]);
  const [mealSchedule, setMealSchedule] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { successToast, errorToast } = useToast();

  const daysValue = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const timesValue = ["Breakfast", "Lunch", "Dinner"];

  const dayOptions = daysValue.map((item) => ({
    value: item,
    name: item,
  }));

  const timeOptions = timesValue.map((item) => ({
    value: item,
    name: item,
  }));

  const dayTextfieldProps: PFTextFieldProps = {
    placeholder: "Select day",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const timeTextfieldProps: PFTextFieldProps = {
    placeholder: "Select time",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const fetchUserPantry = async () => {
    try {
      const { data } = await getUserPantry();
      setUserPantry(data);
    } catch (error) {
      console.log(error);
    }
  };

  const onDaySelect = (value: any, meal: any) => {
    const mealExists = mealSchedule.find((item: any) => item.id === meal.id);
    const filterDays = DAYS_OF_WEEK.filter((item: any) =>
      value.includes(item.name)
    ).map((item) => item.value);
    if (mealExists) {
      setMealSchedule(
        mealSchedule.map((item: any) => ({
          ...item,
          delivery_frequency:
            item.id === meal.id ? filterDays : item.delivery_frequency,
        }))
      );
    } else {
      setMealSchedule([
        ...mealSchedule,
        ...[
          {
            id: meal.id,
            delivery_frequency: filterDays,
          },
        ],
      ]);
    }
  };

  const onTimeSelect = (value: any, meal: any) => {
    const mealExists = mealSchedule.find((item: any) => item.id === meal.id);
    const filterTime = TIME_PERIODS.filter((item: any) =>
      value.includes(capitalizeFirstLetter(item.value))
    ).map((item) => item.value);
    if (mealExists) {
      setMealSchedule(
        mealSchedule.map((item: any) => ({
          ...item,
          delivery_window:
            item.id === meal.id ? filterTime : item.delivery_window,
        }))
      );
    } else {
      setMealSchedule([
        ...mealSchedule,
        ...[
          {
            id: meal.id,
            delivery_window: filterTime,
          },
        ],
      ]);
    }
  };

  const handleUpdateMealSchedule = async () => {
    setIsLoading(true);
    try {
      const reqData: ScheduleUserPantry = {
        userPantry: mealSchedule,
      };
      await scheduleUserPantry(reqData);
      successToast("Meal schedule updated!!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchUserPantry();
  }, []);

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
        {userPantry && !!userPantry?.length ? (
          <>
            {userPantry.map((item: any, index) => (
              <div
                className="p-2 basis-[48%] flex flex-col gap-y-3 rounded border border-solid border-textInitialGrey sm:border-0 sm:basis-[100%]"
                key={index}
              >
                <div className="flex flex-row gap-x-2">
                  <Image
                    src={item?.pantryItem?.imageUrl || DefaultImage}
                    alt="defaultPantry"
                    className="w-8 h-8 rounded-lg"
                    width={100}
                    height={100}
                  />
                  <Typography className="text-sm font-medium sm:text-xs sm:font-normal">
                    {item?.pantryItem?.name || ""}
                  </Typography>
                </div>
                <div className="flex flex-row gap-x-2">
                  <PFDropdown
                    options={dayOptions}
                    isForm
                    textFieldProps={dayTextfieldProps}
                    isMultipleSelect
                    onSelectedValues={(value) => onDaySelect(value, item)}
                  />
                  <PFDropdown
                    options={timeOptions}
                    isForm
                    textFieldProps={timeTextfieldProps}
                    isMultipleSelect
                    onSelectedValues={(value) => onTimeSelect(value, item)}
                  />
                </div>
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

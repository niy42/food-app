/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import {
  getUserPantry,
  MealScheduleUserPantry,
  scheduleUserPantry,
} from "@/service/user.profile.service";
import { useToast } from "@/utils/useToast";
import useUser from "@/utils/useUser";
import { Typography } from "@mui/material";
import { usePush } from "@/utils/usePush";
import { DashboardRoutes } from "@/routes/dashboard.routes";

const useMealSchedule = () => {
  const [customMealSchedule, setCustomMealSchedule] = useState<[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { successToast, errorToast } = useToast();
  const { business } = useUser();
  const { handleNavigation } = usePush();

  if (!business) {
    errorToast("You need to be a business owner to access this page.");
    handleNavigation(DashboardRoutes.root);
  }

  const businessSchedule = business?.delivery_schedule
    ? Object.entries(business?.delivery_schedule as any).flatMap(
        ([weekDay, deliveryTimes]: [any, any]) =>
          deliveryTimes.map((deliveryTime: string) => ({
            weekDay,
            deliveryTime,
          }))
      )
    : [];

  // const dayOptions = DAYS_OF_WEEK.map((item) => {
  //   return {
  //     ...item,
  //     component: (
  //       <Typography
  //         className={`!text-xs ${
  //           !businessSchedule?.find(
  //             (schedule) => schedule?.weekDay === item?.value
  //           )
  //             ? "!text-textColorGray500 !blur-sm"
  //             : ""
  //         }`}
  //       >
  //         {item?.name}
  //       </Typography>
  //     ),
  //   };
  // });

  // const dayOptions = DAYS_OF_WEEK.filter((item) =>
  //   businessSchedule?.some((schedule) => schedule?.weekDay === item?.value)
  // ).map((item) => ({
  //   ...item,
  //   component: <Typography className="text-xs">{item?.name}</Typography>,
  // }));

  const scheduledDays = new Set(businessSchedule?.map((s) => s.weekDay) ?? []);

  const dayOptions = DAYS_OF_WEEK.filter((item) =>
    scheduledDays.has(item.value)
  ).map((item) => ({
    ...item,
    component: <Typography className="text-xs">{item?.name}</Typography>,
  }));

  const timeOptions = TIME_PERIODS.map((item) => ({
    ...item,
    component: (
      <Typography
        className={`!text-xs ${
          !businessSchedule?.find(
            (schedule) => schedule?.deliveryTime === item?.value
          )
            ? "!text-textColorGray500"
            : ""
        }`}
      >
        {item?.name}
      </Typography>
    ),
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
      setCustomMealSchedule(
        data.map((item: any) => ({
          id: item.id,
          name: item.pantryItem.name,
          image: item?.pantryItem?.imageUrl,
          schedule:
            item.schedules && !!item.schedules.length
              ? item.schedules.map((itemSchedule: any, index: number) => {
                  const foundDay: any = DAYS_OF_WEEK.find(
                    (val) =>
                      val.value.toLowerCase() ===
                        itemSchedule.delivery_frequency.toLowerCase() ||
                      val.name.toLowerCase() ===
                        itemSchedule.delivery_frequency.toLowerCase()
                  );
                  const foundTime: any = TIME_PERIODS.find(
                    (val) =>
                      val.value.toLowerCase() ===
                      itemSchedule.delivery_window.toLowerCase()
                  );
                  return {
                    id: index + 1,
                    time: foundTime || "",
                    day: foundDay || "",
                    isActive: index === 0,
                  };
                })
              : [{ id: 1, time: "", day: "", isActive: true }],
        }))
      );
    } catch (error) {
      console.log(error);
    }
  };

  const onDaySelect = (value: any, meal: any, mealSchedule: any) => {
    const isAvailable = !!businessSchedule?.find(
      (schedule) => schedule?.weekDay === value
    );
    if (!isAvailable) {
      errorToast("This delivery time is not available");
      return;
    }
    const foundDay = DAYS_OF_WEEK.find(
      (val) => val.value.toLowerCase() === value.toLowerCase()
    );
    setCustomMealSchedule((prevMealSchedule: any) =>
      prevMealSchedule.map((item: any) =>
        item.id === meal.id
          ? {
              ...item,
              schedule: item.schedule.map((itemSchedule: any) =>
                itemSchedule.id === mealSchedule.id
                  ? { ...itemSchedule, day: foundDay, isActive: true }
                  : { ...itemSchedule, isActive: false }
              ),
            }
          : item
      )
    );
  };

  const onTimeSelect = (value: any, meal: any, mealSchedule: any) => {
    const isAvailable = !!businessSchedule?.find(
      (schedule) => schedule?.deliveryTime === value
    );
    if (!isAvailable) {
      return errorToast("This delivery time is not available");
    }
    const foundTime = TIME_PERIODS.find(
      (val) => val.value.toLowerCase() === value.toLowerCase()
    );
    setCustomMealSchedule((prevMealSchedule: any) =>
      prevMealSchedule.map((item: any) =>
        item.id === meal.id
          ? {
              ...item,
              schedule: item.schedule.map((itemSchedule: any) =>
                itemSchedule.id === mealSchedule.id
                  ? { ...itemSchedule, time: foundTime, isActive: true }
                  : { ...itemSchedule, isActive: false }
              ),
            }
          : item
      )
    );
  };

  const handleUpdateMealSchedule = async () => {
    setIsLoading(true);
    try {
      const reqData: MealScheduleUserPantry = {
        userPantry:
          customMealSchedule?.map((item: any) => ({
            id: item.id,
            schedules: item.schedule.map(
              ({ time, day }: { time: any; day: any }) => ({
                delivery_window: [time?.value],
                delivery_frequency: [day?.value],
              })
            ),
          })) || [],
      };
      await scheduleUserPantry(reqData);
      await fetchUserPantry();
      successToast("Meal schedule updated!!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const handleAddSchedule = (meal: any) => {
    setCustomMealSchedule((prev: any) =>
      prev.map((item: any) =>
        item.id === meal.id
          ? {
              ...item,
              schedule: [
                ...item.schedule,
                {
                  id: item.schedule.length + 1,
                  time: "",
                  day: "",
                },
              ],
            }
          : item
      )
    );
  };

  const handleRemoveScheduleDropdown = (meal: any, mealSchedule: any) => {
    setCustomMealSchedule((prev: any) =>
      prev.map((item: any) =>
        item.id === meal.id
          ? {
              ...item,
              schedule: item.schedule
                .filter((itSchedule: any) => itSchedule.id !== mealSchedule.id)
                .map((itSchedule: any, index: number) => ({
                  ...itSchedule,
                  id: index + 1,
                })),
            }
          : item
      )
    );
  };

  useEffect(() => {
    fetchUserPantry();
  }, []);

  return {
    dayOptions,
    timeOptions,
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
  };
};

export default useMealSchedule;

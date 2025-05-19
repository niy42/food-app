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

const useMealSchedule = () => {
  const [customMealSchedule, setCustomMealSchedule] = useState<[] | null>(null);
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
                      itemSchedule.delivery_frequency.toLowerCase()
                  );
                  const foundTime: any = TIME_PERIODS.find(
                    (val) =>
                      val.value.toLowerCase() ===
                      itemSchedule.delivery_window.toLowerCase()
                  );

                  return {
                    id: index + 1,
                    time: foundTime?.value || "",
                    day: foundDay?.name || "",
                  };
                })
              : [{ id: 1, time: "", day: "" }],
        }))
      );
    } catch (error) {
      console.log(error);
    }
  };

  const onDaySelect = (value: any, meal: any, mealSchedule: any) => {
    const foundDay = DAYS_OF_WEEK.find((val) => val.name === value);
    setCustomMealSchedule((prevMealSchedule: any) =>
      prevMealSchedule.map((item: any) =>
        item.id === meal.id
          ? {
              ...item,
              schedule: item.schedule.map((itemSchedule: any) =>
                itemSchedule.id === mealSchedule.id
                  ? { ...itemSchedule, day: foundDay?.value }
                  : itemSchedule
              ),
            }
          : item
      )
    );
  };

  const onTimeSelect = (value: any, meal: any, mealSchedule: any) => {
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
                  ? { ...itemSchedule, time: foundTime?.value }
                  : itemSchedule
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
              ({ time, day }: { time: string; day: string }) => ({
                delivery_window: [time],
                delivery_frequency: [day],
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
  };
};

export default useMealSchedule;

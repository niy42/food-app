"use client";
import { PFDropdown } from "@/components/PFDropdown";
import { FormControlLabel, FormGroup, Switch, Typography } from "@mui/material";
import React from "react";
import { NOTIFICATION_TIMING } from "./settings.notification.constant";
import Check from "@/assets/svg/check.svg";
import { PFButton } from "@/components/PFButton";
import useSettingsNotifications from "./hooks/useSettingsNotifications";

const SettingsNotification = () => {
  const {
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
    onPushChange,
    onEmailChange,
    pushValue,
    emailValue,
    handleNotificationChanges,
    isLoading,
  } = useSettingsNotifications();

  return (
    <div className="h-full w-full bg-white rounded-2xl p-4 flex flex-col gap-y-1">
      <Typography className="font-bold !font-cormorant sm:hidden">
        Notifications
      </Typography>
      <Typography className="text-xs text-textColorGray500 sm:hidden">
        Set when you want to receive a notification before an order
      </Typography>
      <div className="mt-5 sm:mt-0 flex flex-col gap-y-4 w-[40%] sm:w-full">
        <PFDropdown
          options={NOTIFICATION_TIMING.map((item) => ({
            ...item,
            endIcon: selectedPlan.value === item.value ? <Check /> : <span />,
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
        <FormGroup className="w-full items-center justify-start">
          <FormControlLabel
            className="ml-0 justify-between w-full"
            control={<Switch onChange={onPushChange} checked={pushValue} />}
            label="Push notifications"
            labelPlacement="start"
            sx={{
              "& .MuiTypography-root": {
                fontSize: "12px",
              },
            }}
          />
          <FormControlLabel
            control={<Switch onChange={onEmailChange} checked={emailValue} />}
            className="ml-0 justify-between w-full"
            label="Email notifications"
            labelPlacement="start"
            sx={{
              "& .MuiTypography-root": {
                fontSize: "12px",
              },
            }}
          />
        </FormGroup>
        <PFButton onClick={handleNotificationChanges} loading={isLoading}>
          Save changes
        </PFButton>
      </div>
    </div>
  );
};

export default SettingsNotification;

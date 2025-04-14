/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFButton } from "@/components/PFButton";
import { Box, Radio, RadioGroup, Typography } from "@mui/material";
import React from "react";
import { options } from "../CreatePantry/create-pantry.constant";
import { PFDropdown } from "@/components/PFDropdown";
import useSettingSubscription, {
  GroupProps,
} from "./hooks/useSettingSubscription";
import Check from "@/assets/svg/check.svg";
import { PFModal } from "@/components/PFModal";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Checkbox from "@/assets/svg/Checkbox.svg";
import CloseIcon from "@/assets/svg/x-cancel.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { menuItemSubData } from "../PaymentType";
import { capitalizeFirstLetter } from "@/utils/helpers";

const SettingSubscription = () => {
  const {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business,
    selectedValue,
    setSelectedValue,
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    handlePayment,
    openPaymentModal,
    closePaymentModal,
    isPaymentModalOpen,
    groups,
    openGroupPaymentModal,
    selectedGroupPlan,
    handleGroupPayment,
    isLoading,
  } = useSettingSubscription();

  return (
    <>
      <div className="h-full w-full bg-white rounded-2xl p-4 flex flex-col gap-y-6">
        <div className="flex flex-row sm:flex-col items-center sm:items-start justify-between sm:gap-y-1">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Manage subscriptions
            </Typography>
            <Typography className="text-xs text-textColorGray500 sm:hidden">
              Control how meals are subscribed for and specifically for team
              groups
            </Typography>
          </div>
          <PFButton className="sm:w-full">Save changes</PFButton>
        </div>
        <div className="flex flex-col w-[45%] sm:w-full gap-y-4 sm:mt-3">
          <PFDropdown
            options={options.map((item) => ({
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
          <div className="flex flex-col w-full gap-y-1">
            <div className="flex flex-row sm:flex-col sm:gap-y-1 items-center justify-between text-xs sm:mb-3">
              <Typography className="text-xs">
                Payment type:{" "}
                <span className="font-semibold">
                  {business?.management_percentage === 100 ||
                  business?.member_percentage === 100
                    ? "Solo"
                    : "Split"}{" "}
                  payment
                </span>
              </Typography>
              <button
                className="underline sm:text-start sm:w-full"
                onClick={openPaymentModal}
              >
                Edit payment type
              </button>
            </div>
            <Typography className="text-xs ml-3 sm:ml-0">
              Management:{" "}
              <span className="font-medium">
                {business?.management_percentage || 0}%
              </span>
            </Typography>
            <Typography className="text-xs ml-3 sm:ml-0">
              Team members:{" "}
              <span className="font-medium">
                {business?.member_percentage || 0}%
              </span>
            </Typography>
          </div>
        </div>
        <div className="flex flex-col gap-y-1">
          <Typography className="!font-cormorant text-xs font-bold">
            Group payment type
          </Typography>
          <div className="sm:block grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-4 w-[calc((3_*_min(1fr)+_8px*2)_+_8px)] h-[calc(100vh-460px)] overflow-y-auto hide-scrollbar">
            {groups && !!groups?.length ? (
              groups.map((groupItem: GroupProps, index: number) => (
                <div
                  className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-1 h-32"
                  key={index}
                >
                  <div className="flex flex-row items-center justify-between">
                    <span className="bg-otpBorder p-1 text-xs rounded-2xl">
                      {groupItem.member_percentage === 100 ? "Solo" : "Split"}{" "}
                      payment
                    </span>
                    <button
                      className="text-xs underline"
                      onClick={() => openGroupPaymentModal(groupItem)}
                    >
                      Edit
                    </button>
                  </div>
                  <Typography className="text-xs font-semibold">
                    {capitalizeFirstLetter(groupItem.name)}
                  </Typography>
                  <Typography className="text-xs">
                    Management:{" "}
                    <span className="font-semibold">
                      {groupItem.management_percentage}%
                    </span>
                  </Typography>
                  <Typography className="text-xs">
                    Team members:{" "}
                    <span className="font-semibold">
                      {groupItem.member_percentage}%
                    </span>
                  </Typography>
                </div>
              ))
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <Typography className="text-center text-xs text-textColorGray500 font-medium">
                  You have no Group payment yet.
                </Typography>
              </div>
            )}
          </div>
        </div>
      </div>
      <PFModal isOpen={isPaymentModalOpen} onClose={closePaymentModal}>
        <div className="flex flex-col gap-y-4">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-y-1">
              <Typography className="!font-cormorant font-bold">
                {!selectedGroupPlan
                  ? "Edit payment type"
                  : "Group payment type"}
              </Typography>
              <Typography className="text-xs text-textColorGray500">
                {!selectedGroupPlan
                  ? "Change the payment type of your team"
                  : "Change the payment type of a team group"}
              </Typography>
            </div>
            <CloseIcon onClick={closePaymentModal} className="cursor-pointer" />
          </div>
          <form className="flex flex-col gap-y-9">
            <RadioGroup value={selectedValue} className="flex flex-col gap-y-2">
              {menuItemSubData.map((item: any) => (
                <PFMenuItem
                  onClick={() => setSelectedValue(item.id)}
                  key={item.id}
                  className="p-0"
                  menuItemClassName="flex flex-col gap-y-[6px] text-textColor w-full rounded-lg p-3 pr-1 border-solid border border-otpBorder"
                  startClassName="w-full"
                  startItem={
                    <Box className="flex justify-between items-center w-full ">
                      <Typography className="font-semibold text-textColor">
                        {item.firstText}
                      </Typography>
                      <Radio
                        checked={selectedValue === item.id}
                        onChange={() => setSelectedValue(item.id)}
                        checkedIcon={<Checkbox />}
                        icon={
                          <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                        }
                      />
                    </Box>
                  }
                  centerItem={
                    <Box className="pr-6">
                      <Typography className="text-textColorGray500  text-xs font-medium">
                        {item.secondText}
                      </Typography>
                    </Box>
                  }
                  centerClassName="w-full"
                  endItem={
                    selectedValue === item.id ? (
                      <Box>
                        <Typography className="font-medium text-textColor mt-3 text-sm mb-2 pr-6">
                          {item.splitMethodQA}
                        </Typography>
                        <Box className="pr-6">
                          {item.splitMethodQAOptions?.map(
                            (item: any, index: number) => (
                              <RadioGroup key={item.id}>
                                <Box key={item.id} className="mb-3">
                                  <Box className="flex gap-4 items-center w-full">
                                    <Box
                                      className={item.id === 0 ? "" : "w-full"}
                                    >
                                      {item.input.radio ? (
                                        <PFMenuItem
                                          onClick={() =>
                                            handleSoloPercentage(item.id)
                                          }
                                          className="p-0"
                                          menuItemClassName="pr-1 rounded-lg border-solid border border-textColorGray500 text-sm"
                                          startItem={
                                            <Box className="flex justify-between items-center h-6">
                                              <Typography className="text-sm font-normal text-textColor font-jost">
                                                {item.text}
                                              </Typography>
                                              <Radio
                                                checked={
                                                  selectedSubValue === item.id
                                                }
                                                onChange={() =>
                                                  handleSoloPercentage(item.id)
                                                }
                                                checkedIcon={<Checkbox />}
                                                icon={
                                                  <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                                                }
                                              />
                                            </Box>
                                          }
                                          startClassName="w-full"
                                        />
                                      ) : (
                                        <PFTextField
                                          defaultValue={item.text}
                                          readOnly
                                          inputClasses="text-sm font-normal text-textColor"
                                          className="rounded-xl text-sm  border-textColorGray500 basis-[60%]"
                                        />
                                      )}
                                    </Box>
                                    {item.input.input ? (
                                      <Box className="basis-[40%]">
                                        <PFTextField
                                          endIcon="%"
                                          type="number"
                                          className="rounded-xl border-textColorGray500 text-sm"
                                          value={
                                            index === 0
                                              ? firstValue
                                              : secondValue
                                          }
                                          onChange={(e: any) => {
                                            const value = Math.max(
                                              0,
                                              Math.min(
                                                100,
                                                parseInt(
                                                  e.target.value || "0",
                                                  10
                                                )
                                              )
                                            );
                                            if (index === 0) {
                                              setFirstValue(
                                                value === 0 ? "" : value
                                              );
                                              setSecondValue(
                                                value === 0 ? "" : 100 - value
                                              );
                                            } else {
                                              setSecondValue(
                                                value === 0 ? "" : value
                                              );
                                              setFirstValue(
                                                value === 0 ? "" : 100 - value
                                              );
                                            }
                                          }}
                                          onInput={(
                                            e: React.ChangeEvent<HTMLInputElement>
                                          ) => {
                                            e.target.value =
                                              e.target.value.slice(0, 2);
                                          }}
                                        />
                                      </Box>
                                    ) : null}
                                  </Box>
                                </Box>
                              </RadioGroup>
                            )
                          )}
                        </Box>
                      </Box>
                    ) : null
                  }
                  endClassName="w-full"
                />
              ))}
            </RadioGroup>
            <div className="flex flex-row gap-x-5">
              <PFButton
                variant="outlined"
                className="w-full text-base text-textSecondaryGrey font-semibold bg-transparent border border-otpBorder border-solid"
                onClick={closePaymentModal}
              >
                Cancel
              </PFButton>
              <PFButton
                className="w-full text-base font-semibold"
                loading={isLoading}
                onClick={() =>
                  !selectedGroupPlan ? handlePayment() : handleGroupPayment()
                }
              >
                Save changes
              </PFButton>
            </div>
          </form>
        </div>
      </PFModal>
    </>
  );
};

export default SettingSubscription;

"use client";

import { Typography } from "@mui/material";
import { options } from "../../CreatePantry/create-pantry.constant";
import { PFDropdown } from "@/components/PFDropdown";
import useSettingSubscription, {
  GroupProps,
} from "../hooks/useSettingSubscription";
import Check from "@/assets/svg/check.svg";
import { capitalizeFirstLetter } from "@/utils/helpers";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import classNames from "classnames";
import { useState } from "react";

export default function DesktopCardComponent() {
  const {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business,
    openPaymentModal,
    groups,
    openGroupPaymentModal,
    teamGroups,
  } = useSettingSubscription();
  const others = "others";
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalItems = teamGroups?.length || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedItems =
    teamGroups
      ?.slice(startIndex, endIndex)
      ?.sort((a, b) =>
        a.groupName.toLowerCase() === others
          ? -1
          : b.groupName.toLowerCase() === others
          ? 1
          : 0
      ) || [];

  return (
    <>
      <div className="h-full w-full sm:hidden bg-white rounded-2xl p-4 flex flex-col gap-y-6">
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Manage subscriptions
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Control how meals are subscribed for and specifically for team
              groups
            </Typography>
          </div>
          {/*<PFButton className="sm:hidden">Save changes</PFButton>*/}
        </div>
        <div className="w-[45%] sm:w-full gap-y-4 sm:mt-0 hidden">
          <PFDropdown
            options={options.map((item: any) => ({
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
        </div>
        <div className="grid sm:grid-cols-1 grid-cols-4 gap-4 w-full">
          {displayedItems &&
            Array.isArray(displayedItems) &&
            displayedItems.length > 0 &&
            displayedItems.map((item: any, index: number) => (
              <div key={index} className="flex flex-col gap-y-3 w-full">
                <Typography
                  className={classNames(
                    "!font-cormorant !font-bold",
                    item?.groupName.toLowerCase() === others
                      ? ""
                      : `invisible sm:hidden ${index >= 4 && "md:hidden"}`
                  )}
                >
                  {`${capitalizeFirstLetter(item?.groupName)} Payments`}
                </Typography>
                <div className="gap-2 sm:w-full h-auto">
                  <div className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-2 h-32">
                    <div className="flex flex-row items-center justify-between">
                      <span className="bg-otpBorder p-1 px-2 w-fit text-xs rounded-2xl">
                        {item?.groupName.toLowerCase() === others
                          ? "Default"
                          : `${capitalizeFirstLetter(
                              item?.groupName
                            )} Payments`}
                      </span>
                      <button
                        className="text-xs underline"
                        onClick={openPaymentModal}
                      >
                        Edit
                      </button>
                    </div>
                    <Typography className="text-xs font-semibold">
                      {business?.member_percentage === 100 ? "Solo" : "Split"}{" "}
                      payment
                    </Typography>
                    <Typography className="text-xs">
                      Management:{" "}
                      <span className="font-semibold">
                        {business?.management_percentage}%
                      </span>
                    </Typography>
                    <Typography className="text-xs">
                      Team members:{" "}
                      <span className="font-semibold">
                        {business?.member_percentage}%
                      </span>
                    </Typography>
                  </div>
                  {groups && Array.isArray(groups) && !!groups?.length
                    ? groups.map(
                        (groupItem: GroupProps, groupIndex: number) => (
                          <div
                            className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-1 h-32"
                            key={groupIndex}
                          >
                            <div className="flex flex-row items-center justify-between">
                              <span className="bg-otpBorder p-1 text-xs rounded-2xl">
                                {groupItem.member_percentage === 100
                                  ? "Solo"
                                  : "Split"}{" "}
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
                        )
                      )
                    : null}
                </div>
              </div>
            ))}
        </div>
        <div className="mt-auto">
          {totalItems > itemsPerPage && (
            <CustomPagination
              count={totalPages}
              page={currentPage}
              onPageChange={setCurrentPage}
              className="flex justify-between items-center"
            />
          )}
        </div>
      </div>
    </>
  );
}

export function MobileCardComponent() {
  const {
    business,
    openPaymentModal,
    groups,
    openGroupPaymentModal,
    teamGroups,
  } = useSettingSubscription();
  const others = "others";
  return (
    <>
      <div className="h-full w-full hidden bg-white rounded-2xl p-4 sm:flex flex-col gap-y-6 sm:overflow-y-auto sm:h-[calc(100vh-200px)] sm:overflow-x-hidden hide-scrollbar">
        <div className="flex flex-row sm:flex-col items-center sm:items-start justify-between sm:hidden">
          <div className="flex flex-col gap-y-1">
            <Typography className="font-bold !font-cormorant">
              Manage subscriptions
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Control how meals are subscribed for and specifically for team
              groups
            </Typography>
          </div>
          {/*<PFButton className="sm:hidden">Save changes</PFButton>*/}
        </div>

        <div className="grid sm:grid-cols-1 grid-cols-4 gap-4 w-full">
          {teamGroups &&
            Array.isArray(teamGroups) &&
            teamGroups?.length > 0 &&
            [...teamGroups]
              .sort((a, b) =>
                a.groupName.toLowerCase() === others
                  ? -1
                  : b.groupName.toLowerCase() === others
                  ? 1
                  : 0
              )
              .map((item: any, index: number) => (
                <div key={index} className="flex flex-col gap-y-3 w-full">
                  <Typography
                    className={`!font-cormorant !font-bold ${
                      item?.groupName.toLowerCase() === others
                        ? ""
                        : `invisible sm:hidden ${index >= 4 && "md:hidden"}`
                    }`}
                  >
                    {`${capitalizeFirstLetter(item?.groupName)} Payments`}
                  </Typography>

                  <div className="gap-2 sm:w-full h-auto">
                    {/* Default Card */}
                    <div className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-2 h-32">
                      <div className="flex flex-row items-center justify-between">
                        <span className="bg-otpBorder p-1 px-2 w-fit text-xs rounded-2xl">
                          {item?.groupName.toLowerCase() === others
                            ? "Default"
                            : `${capitalizeFirstLetter(
                                item?.groupName
                              )} Payments`}
                        </span>
                        <button
                          className="text-xs underline"
                          onClick={openPaymentModal}
                        >
                          Edit
                        </button>
                      </div>
                      <Typography className="text-xs font-semibold">
                        {business?.member_percentage === 100 ? "Solo" : "Split"}{" "}
                        payment
                      </Typography>
                      <Typography className="text-xs">
                        Management:{" "}
                        <span className="font-semibold">
                          {business?.management_percentage}%
                        </span>
                      </Typography>
                      <Typography className="text-xs">
                        Team members:{" "}
                        <span className="font-semibold">
                          {business?.member_percentage}%
                        </span>
                      </Typography>
                    </div>
                    {/* Group Cards */}
                    {groups && Array.isArray(groups) && !!groups?.length
                      ? groups.map((groupItem: GroupProps, index: number) => (
                          <div
                            className="border databasesolid border-otpBorder rounded-lg p-3 flex flex-col gap-y-1 h-32"
                            key={index}
                          >
                            <div className="flex flex-row items-center justify-between">
                              <span className="bg-otpBorder p-1 text-xs rounded-2xl">
                                {groupItem.member_percentage === 100
                                  ? "Solo"
                                  : "Split"}{" "}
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
                      : null}
                  </div>
                </div>
              ))}
        </div>
      </div>
    </>
  );
}

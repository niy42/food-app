"use client";

import { Typography } from "@mui/material";
import { GroupProps } from "../hooks/useSettingSubscription";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import { GroupCard } from "./GroupCards";
import { useState } from "react";

export default function DesktopCardComponent({
  groups,
  openGroupPaymentModal,
}: {
  groups: GroupProps[] | null;
  openGroupPaymentModal: (item: GroupProps) => Promise<void>;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalItems = groups?.length || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedItems = groups?.slice(startIndex, endIndex) || [];

  return (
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
      </div>
      <div className="grid sm:grid-cols-1 grid-cols-4 gap-4 w-full">
        {displayedItems &&
          Array.isArray(displayedItems) &&
          displayedItems.length > 0 &&
          displayedItems.map((groupItem: GroupProps, index: number) => (
            <GroupCard
              key={index}
              groupItem={groupItem}
              index={index}
              onEditClick={openGroupPaymentModal}
            />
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
  );
}

export function MobileCardComponent({
  groups,
  openGroupPaymentModal,
}: {
  groups: GroupProps[] | null;
  openGroupPaymentModal: (item: GroupProps) => Promise<void>;
}) {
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
        </div>

        <div className="grid sm:grid-cols-1 grid-cols-4 gap-4 w-full">
          {groups &&
            Array.isArray(groups) &&
            groups?.length > 0 &&
            [...groups].map((groupItem: GroupProps, index: number) => (
              <GroupCard
                key={index}
                groupItem={groupItem}
                index={index}
                onEditClick={openGroupPaymentModal}
              />
            ))}
        </div>
      </div>
    </>
  );
}

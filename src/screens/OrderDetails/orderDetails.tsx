/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import ArrowLeft from "@/assets/svg/arrow-left.svg";
import { IconButton, Typography } from "@mui/material";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFTable } from "@/components/PFTable";
import useOrderDetails from "./hooks/useOrderDetails";
import RemoveOrderModal from "@/components/RemoveOrderModal/removeOrderModal";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import useUser from "@/utils/useUser";
import { setDashboardTab } from "@/utils/utils";
import { CashViewer } from "@/components/CashViewer";
import { capitalizeFirstLetter } from "@/utils/helpers";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { orderStatusColors } from "@/utils/constants";

const OrderDetails = () => {
  const {
    tableData,
    headers,
    onCloseModal,
    isModalOpen,
    handleNavigation,
    orderDetailsData,
    employeeHeaders,
  } = useOrderDetails();

  const { isAdmin } = useUser();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalAmount = orderDetailsData?.checkouts?.reduce(
    (sum: number, eachItem: any) => sum + +eachItem?.total_cost,
    0.0
  );

  return (
    <>
      <div className="flex flex-col gap-y-4 px-4 sm:px-0 lg:px-8 w-full max-w-full overflow-x-hidden">
        {/* Arrow Row with top spacing */}
        <div className="mt-6 sm:mt-10">
          <IconButton
            onClick={() => {
              setDashboardTab("orders");
              handleNavigation(DashboardRoutes.root);
            }}
            className="cursor-pointer !h-8 !w-8 !min-w-8 rounded-full !bg-white"
          >
            <ArrowLeft />
          </IconButton>
        </div>

        {/* Order Title & Status Row */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-y-3">
          <Typography className="font-bold !font-cormorant text-base sm:text-lg">
            Order {isAdmin ? `#${orderDetailsData?.order_no}` : "details"}
          </Typography>

          <PFBadge
            className={`${
              orderStatusColors(orderDetailsData?.status)?.badge
            } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
          >
            <span
              className={`${
                orderStatusColors(orderDetailsData?.status)?.dot
              } h-[6px] w-[6px] rounded-full`}
            />
            {capitalizeFirstLetter(orderDetailsData?.status || "")}
          </PFBadge>
        </div>

        {/* Mobile Layout for Small Screens (≤768px) */}
        <div className="hidden bg-white rounded-lg shadow-md p-4 sm:flex sm:flex-col gap-y-8">
          {/* Amount */}
          <div className="flex justify-between items-center">
            <CashViewer
              amount={totalAmount}
              decimal={2}
              className="font-bold text-lg"
            />
            <button className="text-red-500 text-sm">Cancel order</button>
          </div>

          {/* Meals Ordered and Delivery Window */}
          <div className="flex justify-between text-sm">
            <div>
              <Typography className="text-textColorGray500">
                Meals ordered
              </Typography>
              <Typography className="font-medium">
                {orderDetailsData?.total_meals || "0"}
              </Typography>
            </div>
            <div>
              <Typography className="text-textColorGray500">
                Delivery window
              </Typography>
              <Typography className="font-medium">
                {orderDetailsData?.deliveryWindow || "N/A"}
              </Typography>
            </div>
          </div>

          {/* Date */}
          <div>
            <Typography className="text-textColorGray500 text-sm">
              Date
            </Typography>
            <Typography className="font-medium">
              {orderDetailsData?.createdAt
                ? formatDate(orderDetailsData.createdAt)
                : "N/A"}
            </Typography>
          </div>

          {/* Ordered By */}
          <div>
            <Typography className="text-gray-500 text-sm">
              Ordered by
            </Typography>

            <div className="flex flex-row gap-x-2 items-center py-3">
              <div className="flex flex-row">
                {orderDetailsData?.checkouts
                  ?.slice(0, 3)
                  .map((checkout: any, i: number) => (
                    <PFAvatarVisual
                      key={i}
                      identityString={checkout?.user?.id}
                      imageLink={checkout?.user?.avatarUrl}
                      className="w-5 min-w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
                    />
                  ))}
              </div>
              {orderDetailsData?.checkouts?.length - 3 > 3 && (
                <Typography className="text-xs">
                  +{orderDetailsData?.checkouts?.length - 3} others
                </Typography>
              )}
            </div>
          </div>

          {/* View Team Members Link */}
          <button className="font-bold text-sm text-left mt-2">
            View team members order breakdowns &nbsp; →
          </button>
        </div>

        {/* Table Section for Large Screens (>768px) */}
        <div className="block sm:hidden w-full overflow-x-auto">
          <PFTable
            isCollapse
            isCondense
            tableData={tableData}
            headers={isAdmin ? headers : employeeHeaders}
            bodyCellClassName="text-start border-b border-solid border-badgeBg text-xs px-4 !py-2"
          />
        </div>
      </div>

      {/* Modal */}
      <RemoveOrderModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onRemoveOrder={onCloseModal}
        onKeepOrder={onCloseModal}
      />
    </>
  );
};

export default OrderDetails;

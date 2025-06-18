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
import Image from "next/image";
import { capitalizeFirstLetter } from "@/utils/helpers";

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
            className={`inline-flex flex-row w-fit items-center rounded-full border border-solid px-2 py-0.5 text-sm font-medium ${
              orderDetailsData?.status === 'COMPLETED'
                ? "text-success500 border-success700"
                : "text-warning700 border-warning700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full mr-1 ${
                orderDetailsData?.status === 'COMPLETED' ? "bg-success500" : "bg-warning500"
              }`}
            />
            {capitalizeFirstLetter(orderDetailsData?.status)}
          </PFBadge>
        </div>

        {/* Mobile Layout for Small Screens (≤768px) */}
        <div className="hidden bg-white rounded-lg shadow-md p-4 sm:flex sm:flex-col gap-y-8">
          {/* Amount */}
          <div className="flex justify-between items-center">
            <CashViewer
              amount={orderDetailsData?.amount || 0}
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
                {orderDetailsData?.meals || "0"}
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
              {orderDetailsData?.date
                ? formatDate(orderDetailsData.date)
                : "N/A"}
            </Typography>
          </div>

          {/* Ordered By */}
          <div>
            <Typography className="text-gray-500 text-sm">
              Ordered by
            </Typography>
            <div className="flex items-center mt-1">
              {/* Placeholder for avatars */}
              <div className="flex -space-x-2">
                {orderDetailsData?.orderedBy?.length > 0 ? (
                  orderDetailsData.orderedBy
                    .slice(0, 3)
                    .map((user: any, index: number) => {
                      // Check if user is valid
                      if (!user || typeof user !== "object") {
                        return (
                          <div
                            key={`fallback-${index}`}
                            className="w-8 h-8 rounded-full bg-gray-700 border-2 border-white"
                            aria-label="User avatar"
                          />
                        );
                      }

                      return user.avatarUrl &&
                        typeof user.avatarUrl === "string" ? (
                        <Image
                          key={user.id || index}
                          src={user.avatarUrl}
                          alt={
                            user.name ? `${user.name}'s avatar` : "User avatar"
                          }
                          className="w-8 h-8 rounded-full border-2 border-white object-cover"
                          onError={(e) => {
                            e.currentTarget.src =
                              "/assets/image/user-default.png";
                          }}
                        />
                      ) : (
                        <div
                          key={user.id || index}
                          className="w-8 h-8 rounded-full bg-gray-700 border-2 border-white"
                          aria-label={
                            user.name ? `${user.name}'s avatar` : "User avatar"
                          }
                        />
                      );
                    })
                ) : (
                  <div className="text-sm text-gray-500">
                    No users available
                  </div>
                )}
              </div>
              <Typography className="ml-2 text-sm">
                +{orderDetailsData?.orderedBy?.length - 3 || 0} others
              </Typography>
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

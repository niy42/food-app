/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import ArrowLeft from "@/assets/svg/arrow-left.svg";
import { Box, IconButton, Typography } from "@mui/material";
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
import { NAIRA, orderStatusColors } from "@/utils/constants";
import EmptyState from "@/assets/svg/orders-empty.svg";
import { ReviewModal } from "@/components/ReviewModal";

const OrderDetails = () => {
  const {
    tableData,
    headers,
    selectedItem,
    onCloseModal,
    isModalOpen,
    handleNavigation,
    setSelectedItem,
    orderDetailsData,
    employeeHeaders,
  } = useOrderDetails();

  const { isAdmin } = useUser();

  const deliveryFee = orderDetailsData?.checkouts?.[0]?.delivery_fee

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

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No orders item
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        You don’t have item on your order.
      </Typography>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-y-4 px-4 sm:px-0 lg:px-8 w-full max-w-full overflow-x-hidden">
        <div className="mt-6 sm:mt-10 flex flex-row sm:flex-row justify-between sm:justify-between sm:items-center gap-y-3">
          <div className="flex flex-row gap-x-4 items-center">
            <IconButton
              onClick={() => {
                setDashboardTab("orders");
                handleNavigation(DashboardRoutes.orders);
              }}
              className="cursor-pointer !h-8 !w-8 !min-w-8 rounded-full !bg-white"
            >
              <ArrowLeft />
            </IconButton>
            <Typography className="font-bold !font-cormorant text-base sm:text-lg">
              Order {isAdmin ? `#${orderDetailsData?.order_no}` : "details"}
            </Typography>
            {!isAdmin && (
              <PFBadge
                className={`${
                  orderStatusColors(
                    orderDetailsData?.processed ? "COMPLETED" : "ONGOING"
                  )?.badge
                } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium !text-xs`}
              >
                <span
                  className={`${
                    orderStatusColors(
                      orderDetailsData?.processed ? "COMPLETED" : "ONGOING"
                    )?.dot
                  } h-[6px] w-[6px] rounded-full !text-xs`}
                />
                {capitalizeFirstLetter(
                  orderDetailsData?.processed ? "COMPLETED" : "ONGOING"
                )}
              </PFBadge>
            )}
          </div>

          {isAdmin && (
            <div className="flex items-center justify-end">
              <PFBadge
                className={`${
                  orderStatusColors(orderDetailsData?.status)?.badge
                } px-[10px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
              >
                <span
                  className={`${
                    orderStatusColors(orderDetailsData?.status)?.dot
                  } h-[6px] w-[6px] rounded-full`}
                />
                {capitalizeFirstLetter(orderDetailsData?.status || "")}
              </PFBadge>
            </div>
          )}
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
            emptyState={tableEmptyState}
            isCondense
            tableData={tableData}
            headers={isAdmin ? headers : employeeHeaders}
            bodyCellClassName="text-start border-b border-solid border-badgeBg text-xs px-4 !py-2"
            tableFooter={
              !!deliveryFee && <Box className="bg-white px-10 py-2 flex justify-center gap-5">
                <Typography className="!font-medium">Delivery fee:</Typography>
                <CashViewer amount={+deliveryFee} currencySymbol={NAIRA} />
              </Box>
            }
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
      <ReviewModal
        mealName={(selectedItem?.checkoutItems || [])?.reduce(
          (sum: string, item: any) => `${sum} ${item?.pantryItem?.name}`,
          ""
        )}
        imageUrl={selectedItem?.checkoutItems?.[0]?.pantryItem?.imageUrl || ""}
        pantryItemId={selectedItem?.checkoutItems?.[0]?.pantryItem?.id}
        isOpen={!!selectedItem}
        onClose={() => {
          setSelectedItem(null);
        }}
      />
    </>
  );
};

export default OrderDetails;

"use client";

import React from "react";
import ArrowLeft from "@/assets/svg/arrow-left.svg";
import { Typography } from "@mui/material";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFTable } from "@/components/PFTable";
import useOrderDetails from "./hooks/useOrderDetails";
import RemoveOrderModal from "@/components/RemoveOrderModal/removeOrderModal";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { appendQueryParams } from "@/utils/utils";
import useUser from "@/utils/useUser";

const OrderDetails = ({ id }: { id: number | string }) => {
  console.log(id);
  const {
    tableData,
    headers,
    onCloseModal,
    isModalOpen,
    handleNavigation,
    orderDetailsData,
    employeeHeaders,
  } = useOrderDetails({ id });
  const { isAdmin } = useUser();
  return (
    <>
      <div className="flex flex-col gap-y-5">
        <div className="flex flex-row items-center gap-x-2">
          <ArrowLeft
            onClick={() =>
              handleNavigation(
                appendQueryParams(DashboardRoutes.root, {
                  section: btoa("orders"),
                })
              )
            }
            className="cursor-pointer"
          />
          <Typography className="font-bold !font-cormorant">
            Order {isAdmin ? `#${orderDetailsData?.bd_invoice_id}` : "details"}
          </Typography>
          <PFBadge
            className={`flex flex-row items-center rounded-full ml-2 border border-solid ${
              orderDetailsData?.processed
                ? "!border-success700"
                : "border-warning700"
            } pl-1 pr-[7px] text-sm font-medium ${
              orderDetailsData?.processed
                ? "text-success500"
                : "text-warning700"
            }`}
          >
            <span
              className={`h-1 w-1 rounded-full ${
                orderDetailsData?.processed ? "bg-success500" : "bg-warning500"
              } mr-1`}
            />
            {orderDetailsData?.processed ? "Completed" : "Ongoing"}
          </PFBadge>
        </div>
        <div>
          <PFTable
            isCollapse
            isCondense
            tableData={tableData}
            headers={isAdmin ? headers : employeeHeaders}
            bodyCellClassName="text-start border-b border-solid border-badgeBg text-xs px-4 !py-2"
          />
        </div>
      </div>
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

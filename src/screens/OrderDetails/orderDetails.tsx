"use client";

import React from "react";
import ArrowLeft from "@/assets/svg/arrow-left.svg";
import { Typography } from "@mui/material";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFTable } from "@/components/PFTable";
import useOrderDetails from "./hooks/useOrderDetails";
import RemoveOrderModal from "@/components/RemoveOrderModal/removeOrderModal";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import useUser from "@/utils/useUser";
import { setDashboardTab } from "@/utils/utils";

const OrderDetails = ({ id }: { id: number | string }) => {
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
      <div className="flex flex-col gap-y-5 px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden">
        {/* Arrow Row with top spacing */}
        <div className="mt-6 sm:mt-10 mb-3">
          <ArrowLeft
            onClick={() => {
              setDashboardTab("orders");
              handleNavigation(DashboardRoutes.root);
            }}
            className="cursor-pointer"
          />
        </div>

        {/* Order Title & Status Row */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-y-3">
          <Typography className="font-bold !font-cormorant text-base sm:text-lg">
            Order {isAdmin ? `#${orderDetailsData?.bd_invoice_id}` : "details"}
          </Typography>

          <PFBadge
            className={`inline-flex flex-row w-fit items-center rounded-full border border-solid px-2 py-0.5 text-sm font-medium ${
              orderDetailsData?.processed
                ? "text-success500 border-success700"
                : "text-warning700 border-warning700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full mr-1 ${
                orderDetailsData?.processed ? "bg-success500" : "bg-warning500"
              }`}
            />
            {orderDetailsData?.processed ? "Completed" : "Ongoing"}
          </PFBadge>
        </div>

        {/* Table Section */}
        <div className="w-full overflow-x-auto">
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

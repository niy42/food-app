/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { CashViewer } from "@/components/CashViewer";
import { PFDropdown } from "@/components/PFDropdown";
import OrderIcon from "@/assets/svg/order.svg";
import CancelIcon from "@/assets/svg/shopping-cart-grey.svg";
import ChevronRight from "@/assets/svg/chevron-right.svg";
import { Typography } from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { getDialogRenderPosition } from "@/utils/getDalogRenderPosition";
import { TABLE_FIELDS } from "@/constants";
import { DropdownOptionProps } from "@/utils/interfaces";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";

const useOrderUtils = () => {
  const { handleNavigation } = usePush();
  const { isAdmin } = useUser();
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isCancelOrderOpen, setIsCancelOrderOpen] = useState(false);
  const [anchorPosition, setAnchorPosition] = useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({});

  const onDateClose = () => {
    setIsDateOpen(false);
  };

  const onCloseCancelOrder = () => {
    setIsCancelOrderOpen(false);
  };

  const onOpenCancelOrder = () => {
    setIsCancelOrderOpen(true);
  };

  const openDateModal = (event: any) => {
    setAnchorPosition(
      getDialogRenderPosition({
        event,
        // alignDialog,
        dialogHeight: 404,
        dialogWidth: 348,
        // offset,
      })
    );
    setIsDateOpen(true);
  };
  const dropdownOptions = (status: string) => [
    {
      name: "View order",
      value: "View order",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium text-textSecondaryGrey gap-x-2"
          onClick={() => handleNavigation(DashboardRoutes.orderDetails)}
        >
          <OrderIcon className="text-xs" />
          View order
        </button>
      ),
      endIcon: <span />,
    },
    status === "ongoing" && {
      name: "Cancel order",
      value: "Cancel order",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2 text-error500"
          onClick={onOpenCancelOrder}
        >
          <CancelIcon />
          Cancel order
        </button>
      ),
      endIcon: <span />,
    },
  ];

  const filterDropdownOptions = [
    {
      name: "Date",
      value: "Date",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          onClick={openDateModal}
        >
          Date
        </button>
      ),
      endIcon: <ChevronRight />,
    },
    {
      name: "Date range",
      value: "Date range",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          //   onClick={openDateModal}
        >
          Date range
        </button>
      ),
      endIcon: <ChevronRight />,
    },
  ];

  const triggerComponent = (
    <button className="h-5 w-5 flex items-center justify-center">...</button>
  );

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "bottom",
    horizontal: "right",
  };
  const offset: {
    vertical?: number;
    horizontal?: number;
  } = {
    horizontal: 100,
  };

  const triggerFilterComponent = (
    <button className="bg-white sm:hidden text-xs flex flex-row gap-x-[6px] items-center justify-center rounded-full py-[5px] px-3">
      <FilterAltOutlinedIcon className="text-xs" />
      Filter by
    </button>
  );

  const headers = [
    "Order No.",
    "Date",
    "Delivery window",
    "Meals ordered",
    "Amount",
    "Status",
    "Ordered by",
    "",
  ];

  const employeeHeaders = [
    "Date",
    "Meal ordered (Qty)",
    "Delivery window",
    "Amount",
    "Status",
    "",
  ];

  const formatTableData = (status?: "ongoing" | "completed") =>
    TABLE_FIELDS.map((item) => {
      const dataStatus = status ? status : item.status;
      const options = dropdownOptions(dataStatus);
      return {
        0: (
          <Typography className="text-xs !text-textColorGray900">
            #{item.id}
          </Typography>
        ),
        1: (
          <Typography className="text-xs !text-textColorGray900">
            {item.date}
          </Typography>
        ),
        2: (
          <Typography className="text-xs !text-textColor">
            {item.time}
          </Typography>
        ),
        3: (
          <Typography className="text-xs !text-textColor">
            {item.number}
          </Typography>
        ),
        4: (
          <CashViewer
            className="text-xs"
            amount={item.amount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        5: (
          <PFBadge
            className={`${
              dataStatus === "ongoing"
                ? "bg-warning50 text-warning700"
                : "bg-success50 text-success700"
            } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
          >
            <span
              className={`${
                dataStatus === "ongoing" ? "bg-warning500" : "bg-success500"
              } h-[6px] w-[6px] rounded-full`}
            />
            {dataStatus === "ongoing" ? "Ongoing" : "Completed"}
          </PFBadge>
        ),
        6: (
          <div className="flex flex-row gap-x-2 items-center justify-center">
            <div className="flex flex-row">
              {[...Array(3)].map((_, i) => (
                <PFAvatarVisual
                  key={i}
                  imageLink={TableAvatar}
                  className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
                />
              ))}
            </div>
            <Typography className="text-xs">
              +{item.people - 1} others
            </Typography>
          </div>
        ),
        7: (
          <div className="!h-5 !w-5">
            <PFDropdown
              options={options as DropdownOptionProps<string>}
              triggerComponent={triggerComponent}
              itemClassName="!px-0 !py-0"
              itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
              alignDialog={alignDialog}
              offset={offset}
            />
          </div>
        ),
      };
    });

  const employeeFormatTableData = (status?: "ongoing" | "completed") =>
    TABLE_FIELDS.map((item) => {
      const dataStatus = status ? status : item.status;
      const options = dropdownOptions(dataStatus);
      return {
        0: (
          <Typography className="text-xs !text-textColor">
            {item.date}
          </Typography>
        ),
        1: (
          <div>
            <Typography className="text-xs !text-textColor">
              Jollof Rice and Beef (2)
            </Typography>
            <Typography className="text-xs !text-textColor">
              Fruit Salad (1)
            </Typography>
          </div>
        ),
        2: (
          <Typography className="text-xs !text-textColor">
            {item.time}
          </Typography>
        ),
        3: (
          <CashViewer
            className="text-xs"
            amount={item.amount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        4: (
          <PFBadge
            className={`${
              dataStatus === "ongoing"
                ? "bg-warning50 text-warning700"
                : "bg-success50 text-success700"
            } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
          >
            <span
              className={`${
                dataStatus === "ongoing" ? "bg-warning500" : "bg-success500"
              } h-[6px] w-[6px] rounded-full`}
            />
            {dataStatus === "ongoing" ? "Ongoing" : "Completed"}
          </PFBadge>
        ),
        5: (
          <div className="!h-5 !w-5">
            <PFDropdown
              options={options as DropdownOptionProps<string>}
              triggerComponent={triggerComponent}
              itemClassName="!px-0 !py-0"
              itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
              alignDialog={alignDialog}
              offset={offset}
            />
          </div>
        ),
      };
    });

  const [stateTableData, setStateTableData] = useState(
    isAdmin ? formatTableData : employeeFormatTableData
  );

  const setOngoing = () => {
    setStateTableData(
      isAdmin ? formatTableData("ongoing") : employeeFormatTableData("ongoing")
    );
  };

  const setCompleted = () => {
    setStateTableData(
      isAdmin
        ? formatTableData("completed")
        : employeeFormatTableData("completed")
    );
  };

  const setAll = () => {
    setStateTableData(isAdmin ? formatTableData() : employeeFormatTableData());
  };

        const navigateToSettings = () => {
          handleNavigation(DashboardRoutes.settings);
        };

  return {
    headers: isAdmin ? headers : employeeHeaders,
    tableData: stateTableData,
    triggerComponent,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    openDateModal,
    anchorPosition,
    setOngoing,
    setCompleted,
    setAll,
    onCloseCancelOrder,
    onOpenCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
  };
};

export default useOrderUtils;

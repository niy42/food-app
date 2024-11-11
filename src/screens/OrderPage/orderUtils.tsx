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

const useOrderUtils = () => {
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [anchorPosition, setAnchorPosition] = useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({});

  const onDateClose = () => {
    setIsDateOpen(false);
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
  const dropdownOptions = [
    {
      name: "View order",
      value: "View order",
      component: (
        <button className="w-full flex flex-row items-center justify-start text-xs font-medium text-textSecondaryGrey gap-x-2">
          <OrderIcon className="text-xs" />
          View order
        </button>
      ),
      endIcon: <span />,
    },
    {
      name: "Cancel order",
      value: "Cancel order",
      component: (
        <button className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2 text-error500">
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

  const tableData = [
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00001
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00002
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00003
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00004
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00005
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00006
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00007
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00008
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00009
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #000010
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #000011
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #000012
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #000013
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
  ];

  const triggerFilterComponent = (
    <button className="bg-white text-xs flex flex-row gap-x-[6px] items-center justify-center rounded-full py-[5px] px-3">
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
  return {
    headers,
    tableData,
    triggerComponent,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    openDateModal,
    anchorPosition,
  };
};

export default useOrderUtils;

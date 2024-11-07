"use client";

import { Typography } from "@mui/material";
import React, { useState } from "react";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import { PFBadge } from "@/components/PFBadge/pfBadge";

const OrderPage = () => {
  const tableData = [
    {
      0: "0001",
      1: "13th January, 2024",
      2: "12pm - 4pm",
      3: 4,
      4: "₦40, 000.00",
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: "+ others",
      7: "...",
    },
    {
      0: "0001",
      1: "13th January, 2024",
      2: "12pm - 4pm",
      3: 4,
      4: "₦40, 000.00",
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: "+ others",
      7: "...",
    },
    {
      0: "0001",
      1: "13th January, 2024",
      2: "12pm - 4pm",
      3: 4,
      4: "₦40, 000.00",
      5: (
        <PFBadge className="bg-success50 text-success700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-success500 h-[6px] w-[6px] rounded-full" />
          Completed
        </PFBadge>
      ),
      6: "+ others",
      7: "...",
    },
  ];
  const [customTableData, setTableData] = useState(
    tableData.slice(0, ITEMS_PER_PAGE)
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

  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    const { page, rowsPerPage } = data;

    const startIndex = (page - 1) * rowsPerPage;

    const pageData = tableData.slice(startIndex, startIndex + rowsPerPage);
    setTableData(pageData);
  };
  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-row items-center justify-between">
        <Typography className="text-2xl font-bold !font-cormorant">
          Orders
        </Typography>
        <button className="bg-white flex flex-row items-center justify-center rounded-full py-[5px] px-3">
          <FilterAltOutlinedIcon className="text-sm" />
          Filter by
        </button>
      </div>
      <div className="flex flex-row items-start gap-x-3 text-sm">
        <button className="rounded-3xl bg-pfOrange py-[5px] px-3">
          All orders{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg text-xs">
            50
          </span>
        </button>
        <button className="rounded-3xl bg-white py-[5px] px-3">
          Ongoing/upcoming{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg text-xs">
            10
          </span>
        </button>
        <button className="rounded-3xl bg-white py-[5px] px-3">
          Completed{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg text-xs">
            38
          </span>
        </button>
      </div>
      <div>
        <PFTable
          className="!font-jost h-[calc(100vh-250px)] overflow-y-auto"
          tableData={customTableData}
          headers={headers}
          isCondense
          isCollapse
          headerRowClassName="!h-6"
          headerCellClassName="py-[6px] text-start px-4"
          bodyCellClassName="text-start h-10 border-b border-solid border-badgeBg !font-jost"
          hasMore={tableData?.length > ITEMS_PER_PAGE}
          initRowsPagePage={ITEMS_PER_PAGE}
          onPageChange={onPageChange}
          totalItems={tableData?.length}
        />
      </div>
    </div>
  );
};

export default OrderPage;

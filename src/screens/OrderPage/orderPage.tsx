"use client";

import { Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import { useOrdersPage } from "./hooks/useOrdersPage";
import useOrderUtils from "./orderUtils";
import { PFDropdown } from "@/components/PFDropdown";
import FilterCalendar from "@/components/FilterCalendar/filterCalendar";
import { PFModal } from "@/components/PFModal";
import CancelOrderModal from "@/components/CancelOrderModal/cancelOrderModal";

const OrderPage = () => {
  const {
    headers,
    tableData,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    // openDateModal,
    anchorPosition,
    setOngoing,
    setCompleted,
    setAll,
    onCloseCancelOrder,
    isCancelOrderOpen,
  } = useOrderUtils();
  const { top, left, right, bottom } = anchorPosition;
  const [customTableData, setTableData] = useState(
    tableData.slice(0, ITEMS_PER_PAGE)
  );
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    const { page, rowsPerPage } = data;

    const startIndex = (page - 1) * rowsPerPage;

    const pageData = tableData.slice(startIndex, startIndex + rowsPerPage);
    setTableData(pageData);
  };

  useEffect(() => {
    setTableData(tableData.slice(0, ITEMS_PER_PAGE));
  }, [tableData]);

  const { filterValue, onClickFilter } = useOrdersPage({
    setOngoing,
    setCompleted,
    setAll,
  });
  return (
    <>
      <div className="flex flex-col gap-y-3">
        <div className="flex flex-row items-center justify-between">
          <Typography className="font-bold !font-cormorant">Orders</Typography>
          <PFDropdown
            triggerComponent={triggerFilterComponent}
            options={filterDropdownOptions}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            listItemIconClassName="!min-w-4"
          />
        </div>
        <PFModal
          isOpen={isDateOpen}
          onClose={onDateClose}
          modalStyle={{
            borderRadius: "40px",
          }}
          className={`rounded-2xl !top-[${top}px] !bottom-[${bottom}px] !left-[${left}px] !right-[${right}px]`}
        >
          <FilterCalendar />
        </PFModal>
        <div className="flex flex-row items-start gap-x-3 text-xs">
          {filterValue.map((item, index) => (
            <button
              className={`rounded-3xl ${
                item.isFilter
                  ? "bg-pfOrange !text-textSecondaryGrey"
                  : "bg-white !text-textColorGray500"
              } py-[5px] px-3 text-xs`}
              key={index}
              onClick={() => onClickFilter(item)}
            >
              {item.name}{" "}
              <span
                className={`${
                  item.isFilter ? "bg-[#34405441]" : "bg-otpBorder"
                }  px-2 rounded-lg h-2`}
              >
                {item.value}
              </span>
            </button>
          ))}
        </div>
        <div>
          <PFTable
            className="!font-jost h-[calc(100vh-250px)] overflow-y-auto"
            tableData={customTableData}
            headers={headers}
            isCondense
            isCollapse
            isCellCustomized
            headerRowClassName="!h-6"
            headerCellClassName="py-[6px] text-start px-4 text-xs"
            bodyCellClassName="text-start border-b border-solid border-badgeBg !font-jost !py-2 !px-4 text-xs"
            hasMore={tableData?.length > ITEMS_PER_PAGE}
            initRowsPagePage={ITEMS_PER_PAGE}
            onPageChange={onPageChange}
            totalItems={tableData?.length}
            customCellClassName="text-end"
          />
        </div>
      </div>
      <CancelOrderModal
        isOpen={isCancelOrderOpen}
        onClose={onCloseCancelOrder}
        onCancelOrder={onCloseCancelOrder}
        onKeepOrder={onCloseCancelOrder}
      />
    </>
  );
};

export default OrderPage;

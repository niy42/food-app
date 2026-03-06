/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Box, Typography } from "@mui/material";
import React, { useMemo, useState } from "react";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import { PFDropdown } from "@/components/PFDropdown";
import FilterCalendar from "@/components/FilterCalendar/filterCalendar";
import { PFModal } from "@/components/PFModal";
import CancelOrderModal from "@/components/CancelOrderModal/cancelOrderModal";
import EmptyState from "@/assets/svg/orders-empty.svg";
import Filter from "@/assets/svg/filter-empty.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import Settings from "@/assets/svg/settings.svg";
import Image from "next/image";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";
import useUser from "@/utils/useUser";
import useOrdersPage from "./hooks/userOrdersPage";
import { PFButton } from "@/components/PFButton";
import { OrderCardMobile } from "@/components/OrderCardMobile";
import { DataRenderer } from "@/components/DataRenderer";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { useSwipeable } from "react-swipeable";
import { motion, AnimatePresence } from "framer-motion";
import { formatDateWithString } from "@/utils/helpers";

const OrderPage = () => {
  const {
    headers,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    anchorPosition,
    onCloseCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
    tabValue,
    onClickFilter,
    preselectedFilters,
    activeTab,
    allOrders,
    isAdmin,
    isLoading,
    count,
    formatTableData,
    employeeFormatTableData,
    setActiveFilters,
    setPreselectedFilters,
    handleFetchOrders,
    currentPage,
  } = useOrdersPage();

  const { top, left, right, bottom } = anchorPosition;
  const [searchQuery, setSearchQuery] = useState("");
  const { business } = useUser();

  // Calculate total pages
  const totalPages = Math.ceil(count / ITEMS_PER_PAGE);

  // Swipe handlers for pagination
  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      if (currentPage < totalPages) {
        onPageChange({ page: currentPage + 1, rowsPerPage: ITEMS_PER_PAGE });
      }
    },
    onSwipedRight: () => {
      if (currentPage > 1) {
        onPageChange({ page: currentPage - 1, rowsPerPage: ITEMS_PER_PAGE });
      }
    },
    preventScrollOnSwipe: true,
    trackTouch: true,
  });

  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    handleFetchOrders(data.page);
  };

  const filteredOrders = useMemo(() => {
    const cleanedSearchQuery = searchQuery.startsWith("#")
      ? searchQuery?.slice(1)?.toLowerCase?.()
      : searchQuery?.toLowerCase?.();
    return allOrders.filter(
      (item: any) =>
        item.order_no?.toLowerCase?.()?.includes(cleanedSearchQuery) ||
        item?.status?.toLowerCase?.()?.includes(cleanedSearchQuery) ||
        formatDateWithString(item.createdAt)?.toLowerCase?.()?.includes(cleanedSearchQuery)
    );
  }, [allOrders, searchQuery]);

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="w-40 h-40" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No orders
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        You don&apos;t have any orders yet.
      </Typography>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-y-3 h-full">
        <div className="flex flex-row sm:flex-col sm:gap-y-3 sm:items-start items-center justify-between">
          <div className="w-full sm:mb-2">
            <div className="sm:flex justify-between items-center w-full">
              <div className="sm:flex sm:!ml-2 flex-col hidden">
                <Typography className="text-lg !font-cormorant font-bold">
                  Orders
                </Typography>
              </div>
              <div className="hidden sm:flex flex-row items-center justify-between">
                <div className="flex flex-row gap-x-2">
                  <Settings
                    className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                    onClick={navigateToSettings}
                  />
                  <PFDropdown
                    triggerComponent={
                      business?.logoUrl ? (
                        <div className="h-10 w-10 rounded-full border border-gray-100 border-solid">
                          <Image
                            src={business?.logoUrl || ""}
                            className="h-full w-full rounded-full block object-cover"
                            height={35}
                            width={35}
                            alt="business-logo"
                          />
                        </div>
                      ) : (
                        <BizLogo className="h-10 w-10" />
                      )
                    }
                    options={Users_Logout_Options()}
                    itemClassName="!p-1 !py-2"
                    dialogBodyClassName="!p-2 !overflow-y-hidden"
                  />
                </div>
              </div>
            </div>
            <Typography className="hidden sm:block sm:!ml-2 -mt-2 font-medium text-xs text-textColorGray500">
              Manage all your orders
            </Typography>
          </div>
          <div className="hidden sm:flex flex-row gap-x-3 items-center sm:w-full">
            <PFTextField
              isSearch
              placeholder="Search an order"
              className="rounded-full"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "80px !important",
                },
              }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <PFIconButton shape={ButtonShapes.rounded} className="bg-pfOrange">
              <Filter className="text-textColor text-sm" />
            </PFIconButton>
          </div>
          <PFDropdown
            triggerComponent={
              <button className="bg-white whitespace-nowrap !text-textColor sm:hidden text-xs flex flex-row gap-x-[6px] items-center justify-center rounded-full py-[5px] px-3">
                <FilterAltOutlinedIcon className="text-xs" />
                Filter by
              </button>
            }
            options={filterDropdownOptions}
            alignDialog={{ horizontal: "right" }}
            offset={{ horizontal: 118 }}
            maxHeight={250}
            dialogWidth={300}
            keepOpen
            itemClassName="!px-1 !py-1.5 bg-[#F2F4F7]"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            listItemIconClassName="!min-w-4"
            dialogActionClick={() => {}}
            dialogActionContent={
              <PFButton
                className="w-full rounded-md"
                onClick={() => setActiveFilters(preselectedFilters)}
              >
                Update
              </PFButton>
            }
          />
        </div>
        <div
          className="flex flex-row items-start gap-x-3 text-xs sm:w-full xs:w-[calc(100vw-32px)] xs:overflow-x-auto whitespace-nowrap hide-scrollbar"
          style={{
            overscrollBehaviorX: "none",
            WebkitOverflowScrolling: "auto",
          }}
        >
          {tabValue.map((item, index) => (
            <button
              className={`rounded-3xl flex-shrink-0 flex flex-row ${
                item.value === activeTab
                  ? "bg-pfOrange !text-textSecondaryGrey"
                  : "bg-white !text-textColorGray500"
              } py-[5px] px-3 text-xs`}
              key={index}
              onClick={() => onClickFilter(item)}
            >
              <Typography className="w-full text-xs">{item.name}</Typography>
              <span
                className={`${
                  item.value === activeTab ? "bg-[#34405441]" : "bg-otpBorder"
                } px-2 py-[2px] ml-1 rounded-lg`}
              >
                {item?.count}
              </span>
            </button>
          ))}
        </div>
        <PFTable
          isLoading={isLoading}
          className="h-[calc(100vh-250px)] sm:h-[calc(100vh-350px)] overflow-y-auto sm:hidden"
          tableData={
            isAdmin
              ? employeeFormatTableData(allOrders)
              : formatTableData(allOrders)
          }
          emptyState={tableEmptyState}
          headers={headers}
          isCondense
          isCollapse
          isCellCustomized
          headerRowClassName="!h-6"
          headerCellClassName="py-[6px] text-start px-4 text-xs"
          bodyCellClassName="text-start border-b border-solid border-badgeBg !py-2 !px-4 text-xs"
          initRowsPagePage={ITEMS_PER_PAGE}
          onPageChange={onPageChange}
          totalItems={count}
          customCellClassName="text-end"
        />
        <div className="hidden sm:flex flex-col">
          <DataRenderer
            isLoading={isLoading}
            isEmpty={!allOrders?.length}
            renderEmpty={
              <div className="flex items-center justify-center h-[calc(100vh-320px)] w-full">
                <div className="">{tableEmptyState}</div>
              </div>
            }
          >
            {() => (
              <Box
                {...swipeHandlers}
                className="flex flex-col h-[calc(100vh-240px)] overflow-y-auto gap-3 px-2 py-4 hide-scrollbar"
                style={{
                  overscrollBehaviorY: "none",
                  WebkitOverflowScrolling: "auto",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col gap-3"
                  >
                    {filteredOrders.map((item: any, index) => (
                      <OrderCardMobile
                        orderId={item?.order_no}
                        id={item?.id}
                        status={item?.status}
                        amount={item?.amount}
                        date={item?.createdAt}
                        key={index}
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
                {filteredOrders.length > 0 && (
                  <div className="text-center text-xs text-gray-400 mt-3">
                    Page {currentPage} of {totalPages}
                  </div>
                )}
              </Box>
            )}
          </DataRenderer>
        </div>
      </div>
      <PFModal
        isOpen={isDateOpen}
        onClose={onDateClose}
        modalStyle={{
          borderRadius: "40px",
        }}
        className={`rounded-md !top-[${top}px] !bottom-[${bottom}px] !left-[${left}px] !right-[${right}px]`}
      >
        <FilterCalendar
          onConfirm={(e) => {
            setPreselectedFilters({ ...preselectedFilters, date: e as any });
            onDateClose();
          }}
          endDateRequired={true}
        />
      </PFModal>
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

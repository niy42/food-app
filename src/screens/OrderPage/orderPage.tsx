/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Box, Typography } from "@mui/material";
import React, { Dispatch } from "react";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
//import useOrderUtils from "./hooks/userOrdersPage";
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
//import BizLogo from "@/assets/svg/companyLogo.svg";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";
import useUser from "@/utils/useUser";
// import { appendQueryParams, removeUserSession } from "@/utils/utils";
// import { AuthRoutes } from "@/routes/auth.routes";
// import { usePush } from "@/utils/usePush";
import useOrdersPage from "./hooks/userOrdersPage";
// import { FilterOption } from "@/components/FilterOption";
// import useFetchData from "./hooks/useFetchData";
import { PFButton } from "@/components/PFButton";
import { OrderCardMobile } from "@/components/OrderCardMobile";
import { DataRenderer } from "@/components/DataRenderer";
// import { Pagination } from "@/components/Pagination";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";

const OrderPage = () => {
  const {
    headers,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    //openDateModal,
    anchorPosition,
    onCloseCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
    tabValue,
    //isTeamFilterOpen,
    //setIsTeamFilterOpen,
    onClickFilter,
    //isGroupFilterOpen,
    //setIsGroupFilterOpen,
    preselectedFilters,
    activeTab,
    allOrders,
    isAdmin,
    isLoading,
    count,
    // currentPage,
    formatTableData,
    employeeFormatTableData,
    setActiveFilters,
    setPreselectedFilters,
    handleFetchOrders,
  } = useOrdersPage();
  const { top, left, right, bottom } = anchorPosition;
  const { business } = useUser();
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    handleFetchOrders(data?.page);
  };

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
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
              <div className="sm:flex flex-col hidden">
                <Typography className="hidden sm:flex text-lg !font-cormorant font-bold">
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
                          {" "}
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
            <Typography className="hidden sm:block -mt-2 font-medium text-xs text-textColorGray500">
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
            />{" "}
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
        {/* sm:w-[calc(100vw-32px)] */}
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
          className=" h-[calc(100vh-250px)] sm:h-[calc(100vh-350px)] overflow-y-auto sm:hidden"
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
          // hasMore={tableData?.length > ITEMS_PER_PAGE}
          initRowsPagePage={ITEMS_PER_PAGE}
          onPageChange={onPageChange}
          totalItems={count}
          customCellClassName="text-end"
        />
        <div className="hidden sm:flex h-[calc(100vh-200px)] sm:h-[calc(100vh-240px)] flex-col">
          <DataRenderer
            isLoading={isLoading}
            isEmpty={!allOrders?.length}
            renderEmpty={
              <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2 bg-white">
                <EmptyState className="h-[100px] w-[100px]" />
                <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                  No orders
                </Typography>
                <Typography className=" text-center text-xs text-textColor">
                  You don’t have any orders yet.
                </Typography>
              </div>
            }
          >
            {() => (
              <Box
                className="flex flex-col overflow-y-auto gap-3 pb-6 flex-1 hide-scrollbar"
                style={{
                  overscrollBehaviorY: "none",
                  WebkitOverflowScrolling: "auto",
                }}
              >
                {allOrders.map((item: any, index) => (
                  <OrderCardMobile
                    orderId={item?.order_no}
                    id={item?.id}
                    status={item?.status}
                    amount={item?.amount}
                    date={item?.createdAt}
                    key={index}
                  />
                ))}
              </Box>
            )}
          </DataRenderer>
          {/* <Pagination
            activePage={+currentPage}
            totalCount={count}
            onChange={(event) => {
              onPageChange({ page: event?.page, rowsPerPage: event?.limit });
            }}
          /> */}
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

      {/* <FilterOption
        isOpen={isTeamFilterOpen}
        onClose={() => setIsTeamFilterOpen(false)}
        isLoading={isLoadingTeamMembers}
        title="Select team member"
        value=""
        options={teamMembers?.map((item: any) => ({
          ...item,
          value: item?.id,
          name: item?.email,
        }))}
        onSelect={() => {}}
      />

      <FilterOption
        isOpen={isGroupFilterOpen}
        onClose={() => setIsGroupFilterOpen(false)}
        title="Select group"
        value=""
        options={[]}
        onSelect={() => {}}
      /> */}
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

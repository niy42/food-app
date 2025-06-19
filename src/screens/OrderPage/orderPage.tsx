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
import PFLogo from "@/assets/svg/pf-logo.svg";
import Settings from "@/assets/svg/settings.svg";
import Image from "next/image";
import BizLogo from "@/assets/svg/companyLogo.svg";
import { USERS_LOGOUT_OPTIONS } from "@/components/DashboardLayout/dashboard.layout.constant";
import useUser from "@/utils/useUser";
// import { appendQueryParams, removeUserSession } from "@/utils/utils";
// import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import useOrdersPage from "./hooks/userOrdersPage";
// import { FilterOption } from "@/components/FilterOption";
import useFetchData from "./hooks/useFetchData";
import { PFButton } from "@/components/PFButton";
import { OrderCardMobile } from "@/components/OrderCardMobile";
import { DataRenderer } from "@/components/DataRenderer";

const OrderPage = ({
  setUserTabOrder,
}: {
  setUserTabOrder?: Dispatch<any>;
}) => {
  const {
    headers,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    onDateClose,
    // openDateModal,
    anchorPosition,
    onCloseCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
    tabValue,
    isTeamFilterOpen,
    setIsTeamFilterOpen,
    onClickFilter,
    isGroupFilterOpen,
    setIsGroupFilterOpen,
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
  } = useOrdersPage({
    setUserTabOrder,
  });
  const { top, left, right, bottom } = anchorPosition;

  const { teamMembers, isLoadingTeamMembers } = useFetchData();
  const { business, resetUserReduxData } = useUser();
  const { handleNavigation } = usePush();
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    handleFetchOrders(data?.page);
  };

  /*const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: "employee" });
    }

    if (REDIRECT_AFTER_LOGOUT) {
      handleNavigation(link);
    }
  };*/

  const onSelect = (value: any) => {
    if (value === "logout") {
      //logoutUser();
    }
  };

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No orders
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        You don’t have any orders yet.
      </Typography>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-y-3">
        <div className="flex flex-row sm:flex-col sm:gap-y-3 sm:items-start items-center justify-between">
          <div className="flex flex-col sm:hidden">
            <Typography className="font-bold !font-cormorant">
              Orders
            </Typography>
            <Typography className="hidden sm:block text-xs text-textColorGray500">
              Manage all your orders
            </Typography>
          </div>
          <div className="hidden sm:flex flex-row w-full items-center justify-between">
            <PFLogo className="h-11 w-[30vw]" />
            <div className="flex flex-row gap-x-2">
              <Settings
                className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                onClick={navigateToSettings}
              />
              <PFDropdown
                triggerComponent={
                  business?.logoUrl ? (
                    <Image
                      src={business?.logoUrl || ""}
                      className="h-10 w-10 rounded-full"
                      height={44}
                      width={44}
                      alt="business-logo"
                    />
                  ) : (
                    <BizLogo className="h-10 w-10" />
                  )
                }
                options={USERS_LOGOUT_OPTIONS}
                itemClassName="!p-1 !py-2"
                onSelect={onSelect}
              />
            </div>
          </div>
          <div className="hidden sm:flex flex-row gap-x-3 items-center sm:w-full">
            <PFTextField
              isSearch
              className="rounded-full"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "80px !important",
                },
              }}
            />{" "}
            <PFIconButton shape={ButtonShapes.rounded}>
              <Filter className="text-textColor text-sm" />
            </PFIconButton>
          </div>
          <PFDropdown
            triggerComponent={triggerFilterComponent}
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
        <div className="sm:hidden flex flex-row items-start gap-x-3 text-xs sm:w-[calc(100vw-32px)] sm:overflow-x-auto whitespace-nowrap">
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

        <div>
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
          <div className="hidden sm:block sm:h-[calc(100vh-320px)] mt-5">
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
                <Box className="flex flex-col gap-3">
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
          </div>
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

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Badge, Box, Typography } from "@mui/material";
import EmptyState from "@/assets/svg/orders-empty.svg";
import useStoreCreditTransaction from "@/screens/StoreCreditTransactions/hooks/useStoreCreditTransactions";
import { ITEMS_PER_PAGE } from "@/constants";
import { BDTextField } from "@/components/FormFields/BDTextField";
import classNames from "classnames";
import styles from "./storeCreditTransactions.module.css";
import { PFDatePicker } from "@/components/PFDatePicker";
import { PFTable } from "@/components/PFTable";
import Avatar from "@/assets/image/Avatar.png";
import Date from "@/assets/image/date.png";
import Money from "@/assets/image/money-2.png";
import Image from "next/image";
import { storeCreditStatusMobile } from "./storeCreditTransactions.constants";
import { capitalizeFirstLetter } from "@/utils/helpers";
import { CashViewer } from "@/components/CashViewer";
import FilterIcon from "@/assets/svg/filter-empty.svg";
//import { useState } from "react";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import SearchIcon from "@/assets/svg/searchIcon.svg";

export const StoreCreditTransaction = () => {
  const {
    headers,
    formInstance,
    tableData,
    totalCreditReceived,
    totalCreditBalance,
    isLoading,
  } = useStoreCreditTransaction();
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    // const { page, rowsPerPage } = data;
    // const startIndex = (page - 1) * rowsPerPage;
    // const pageData = [].slice(startIndex, startIndex + rowsPerPage);
    // setTableData(pageData);
  };
  const getRowValues = (row: any) => ({
    source: row[0].props.children,
    date: row[1].props.children,
    status: row[2].props.children.props.children,
    amount: row[3].props.amount,
    balance: row[4].props.amount,
  });
  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No meal credit
      </Typography>
      <Typography className="text-center text-xs font-medium text-textColor">
        You don’t have any meal credit transaction yet.
      </Typography>
    </div>
  );

  // Dummy data
  const summaryData = {
    available: "₦0",
    used: "₦0",
    received: "₦0",
  };

  return (
    <div
      className={classNames(
        "h-full w-full rounded-2xl p-4 sm:p-3 bg-white sm:mt-4",
        styles.storeCreditRoot
      )}
    >
      <div className="flex items-center justify-between">
        {/* Header Section */}
        <div className="mb-4 sm:hidden block">
          <Typography className="font-bold !font-cormorant text-lg sm:text-xl text-textColor">
            Meal Credits
          </Typography>
          <Typography className="text-xs text-textColorGray400 ">
            View your meal credit history to see used credits and covered meals.
          </Typography>
        </div>

        {/* Mobile Search Bar*/}
        <Box className="sm:flex sm:flex-row sm:gap-x-2 w-auto sm:w-full hidden">
          <PFTextField
            endIcon={<SearchIcon />}
            placeholder="Search"
            className="border rounded-lg border-solid border-otpBorder w-auto sm:w-full"
          />
          <button
            className="border sm:block hidden border-solid border-otpBorder p-2 rounded-lg"
            onClick={() => {}}
          >
            <FilterIcon className="text-textColorGray500" />
          </button>
        </Box>

        {/* Search Bar */}
        <div className="sm:hidden mb-4 flex items-center gap-2">
          <BDTextField
            name="search"
            className={classNames(
              "w-full h-10 bg-white rounded-md border border-solid border-TextColorGray200"
            )}
            control={formInstance?.control}
            placeholder="Search"
            inputClasses="z-[9999] h-8 text-xs"
            isSearch
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px !important",
              },
            }}
          />
          <div className="sm:hidden block min-w-40">
            <PFDatePicker />
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex gap-4">
          <HeaderDetailsCard
            className="bg-[#F6FEF9]"
            title="Meal Credit Available"
            value={totalCreditBalance}
            valueClassName="text-[#12B76A]"
          />
          <HeaderDetailsCard
            className="bg-[#FCE6D0]"
            title="Meal Credit Used"
            value={totalCreditReceived - totalCreditBalance}
            valueClassName="text-[#C96D10]"
          />
          <HeaderDetailsCard
            className="bg-[#F5FBFF]"
            title="Meal Credit Received"
            value={totalCreditReceived}
            valueClassName="text-[#0BA5EC]"
          />
        </div>
        <div className="sm:grid sm:grid-cols-1 hidden gap-3 mb-4 !font-jost">
          <div className="bg-[#F6FEF9] p-3 rounded-lg">
            <Typography className="text-xs text-[#A3A3A3]">
              Meal Credit Available
            </Typography>
            <Typography className="text-[16px] font-semibold text-textColorGreen">
              {summaryData.available}
            </Typography>
          </div>
          <div className="bg-lightPink p-3 rounded-lg">
            <Typography className="text-xs text-textColorGray400">
              Meal Credit Used
            </Typography>
            <Typography className="text-[16px] font-semibold text-lightOrange">
              {summaryData.used}
            </Typography>
          </div>
          <div className="bg-textInitialGrey p-3 rounded-lg">
            <Typography className="text-xs text-textColorGray400">
              Meal Credit Received
            </Typography>
            <Typography className="text-[16px] font-semibold text-blue">
              {summaryData.received}
            </Typography>
          </div>
        </div>

        {/* Transaction List (Card Format - Mobile) */}
        <div className="space-y-1 hidden sm:block bg-gray-200 p-1 rounded-lg">
          {tableData.length > 0
            ? tableData.map((row: any, index: number) => {
                const { source, date, status, amount, balance } =
                  getRowValues(row);
                return (
                  <div
                    key={index}
                    className="bg-white w-full p-3 rounded-lg flex flex-col items-start gap-3 border border-textColorGray200 shadow-sm"
                  >
                    {/* Icon */}
                    <div className="text-textColorGray500">
                      <Image src={Avatar} alt="doc" height={35} width={35} />
                    </div>
                    {/* Transaction Details */}
                    <div className="flex-1 flex flex-col space-y-2 w-full">
                      <div className="relative flex items-center justify-between w-full mb-3">
                        <Typography className="text-sm font-medium text-textColor">
                          {source}
                        </Typography>
                        {/* Status Badge */}
                        <div className="!h-1 !w-1 absolute -top-1 right-14">
                          <Badge
                            className={classNames(
                              "px-4 py-1 rounded-[20px] text-xs font-medium",
                              storeCreditStatusMobile(status)
                            )}
                          >
                            {capitalizeFirstLetter(status)}
                          </Badge>
                        </div>
                      </div>
                      {/* Date and Amount */}
                      <div className="flex items-center gap-2">
                        <Image src={Date} alt="date" height={15} width={15} />
                        <Typography className="text-xs text-textColorGray400">
                          {date}
                        </Typography>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image src={Money} alt="money" height={15} width={15} />
                        <Typography className="text-xs text-textColor">
                          Amount: {amount} Balance: {balance}
                        </Typography>
                      </div>
                    </div>
                  </div>
                );
              })
            : tableEmptyState}
        </div>

        {/* Transaction List (Table Format - Larger Screens Only) */}
        <div className="mt-4 block sm:hidden">
          <PFTable
            isLoading={isLoading}
            className="h-[calc(100vh-250px)] sm:h-[calc(100vh-350px)] overflow-y-auto"
            tableData={tableData}
            emptyState={tableEmptyState}
            bodyRowClassName="h-full"
            headers={headers}
            isCondense
            isCollapse
            isCellCustomized
            headerRowClassName="!h-6"
            headerCellClassName="py-[6px] text-start px-4 text-xs"
            bodyCellClassName="text-start border-b border-solid border-badgeBg !py-2 !px-4 text-xs"
            hasMore={tableData?.length > ITEMS_PER_PAGE}
            initRowsPagePage={ITEMS_PER_PAGE}
            onPageChange={onPageChange}
            totalItems={tableData?.length}
            customCellClassName="text-end"
          />
          {/* <div className="hidden sm:block sm:bg-white sm:h-[calc(100vh-320px)]">
        <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
          <EmptyState className="h-[100px] w-[100px]" />
          <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
            No transaction
          </Typography>
          <Typography className="text-xs text-textColor">
            You don’t have any credit note transactions yet.
          </Typography>
        </div>
      </div> */}
        </div>
      </div>
    </div>
  );
};

function HeaderDetailsCard({
  className,
  title,
  value,
  valueClassName,
}: {
  className?: string;
  title: string;
  value: number | string;
  valueClassName?: string;
}) {
  return (
    <div className={classNames("flex-1 p-4 rounded-md", className)}>
      <Typography className="text-xs font-normal text-textColorGray500">
        {title}
      </Typography>
      <Box>
        <CashViewer
          amount={value}
          valueClassName={classNames("text-sm", valueClassName)}
          symbolClassName={classNames("text-sm", valueClassName)}
        />
      </Box>
    </div>
  );
}

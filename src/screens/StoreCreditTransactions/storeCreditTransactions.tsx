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
import { PFButton } from "@/components/PFButton";
import { RequestMealCreditModal } from "@/components/RequestMealCreditModal";
import { useState } from "react";
import SuccessModal from "@/components/SucessModal/successModal";
import successImage from "@/assets/json/successImage.gif";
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
  const [isRequestCredit, setIsRequestCredit] = useState(false);
  const [isCreditRequestSuccessful, setIsCreditRequestSuccessful] =
    useState(false);
  const getRowValues = (
    row: any
  ): {
    source: any;
    date: any;
    status: any;
    amount: any;
    balance: any;
  } => ({
    source: row?.[0]?.props?.children,
    date: row?.[1]?.props?.children,
    status: row?.[2]?.props?.children?.props?.children,
    amount: row?.[3]?.props?.amount,
    balance: row?.[4]?.props?.amount,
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

  return (
    <div
      className={classNames(
        "h-full overflow-y-hidden !hide-scrollbar w-full rounded-2xl sm:px-4 sm:pt-2 sm:pb-4 p-4 bg-white",
        styles.storeCreditRoot
      )}
    >
      <div className="flex items-start justify-between space-y-4 mb-6">
        {/* Header Section */}
        <div className="mb-4 sm:hidden flex flex-col">
          <Typography className="font-bold !font-cormorant text-lg sm:text-xl text-textColor">
            Meal Credits
          </Typography>
          <Typography className="text-xs text-textColorGray400">
            View your meal credit history to see used credits and covered meals.
          </Typography>
        </div>

        {/* Search Bar */}
        <div className="mb-4 flex items-center gap-2 sm:w-full ">
          <BDTextField
            name="search"
            className={classNames(
              "w-full h-10 bg-white rounded-md border border-solid border-gray-200"
            )}
            control={formInstance?.control}
            placeholder="Search"
            inputClasses="z-[0] h-8 text-xs"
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
          <PFButton
            className="w-[250px]"
            onClick={() => setIsRequestCredit(true)}
          >
            Request credits
          </PFButton>
        </div>
      </div>

      <div className="p-4 flex flex-col sm:p-0 sm:w-full">
        <div className="flex gap-4 sm:hidden">
          <HeaderDetailsCard
            className="bg-textInitialGrey"
            title="Meal Credit Available"
            value={totalCreditBalance}
            valueClassName="text-textColorGreen"
          />
          <HeaderDetailsCard
            className="bg-lightPink"
            title="Meal Credit Used"
            value={(+totalCreditReceived || 0) - (+totalCreditBalance || 0)}
            valueClassName="text-lightOrange"
          />
          <HeaderDetailsCard
            className="bg-textInitialGrey"
            title="Meal Credit Received"
            value={totalCreditReceived}
            valueClassName="text-blue"
          />
        </div>
        <div className="sm:grid w-full sm:grid-cols-1 hidden gap-3 mb-4 !font-jost">
          <div className="bg-textInitialGrey p-3 rounded-lg">
            <Typography className="text-xs text-textColorGray400">
              Meal Credit Available
            </Typography>
            <Typography className="text-[16px] font-semibold text-textColorGreen">
              <CashViewer
                amount={totalCreditBalance}
                valueClassName={classNames("text-sm")}
                symbolClassName={classNames("text-sm")}
              />
            </Typography>
          </div>
          <div className="bg-lightPink p-3 rounded-lg">
            <Typography className="text-xs text-textColorGray400">
              Meal Credit Used
            </Typography>
            <Typography className="text-[16px] font-semibold text-lightOrange">
              <CashViewer
                amount={
                  Number(totalCreditReceived) - Number(totalCreditBalance) || 0
                }
                valueClassName={classNames("text-sm")}
                symbolClassName={classNames("text-sm")}
              />
            </Typography>
          </div>
          <div className="bg-textInitialGrey p-3 rounded-lg">
            <Typography className="text-xs text-textColorGray400">
              Meal Credit Received
            </Typography>
            <Typography className="text-[16px] font-semibold text-blue">
              <CashViewer
                amount={totalCreditReceived}
                valueClassName={classNames("text-sm")}
                symbolClassName={classNames("text-sm")}
              />
            </Typography>
          </div>
        </div>

        {/* Transaction List (Card Format - Mobile) */}
        <div className="space-y-1 hidden sm:block bg-gray-200 p-1 rounded-lg">
          {tableData?.length > 0
            ? tableData?.map((row: any, index: number) => {
                const { source, date, status, amount, balance } =
                  getRowValues(row);
                return (
                  <div
                    key={index}
                    className="bg-white w-full p-3 rounded-lg flex flex-col items-start gap-3 border border-gray-200 shadow-sm"
                  >
                    {/* Icon */}
                    <div className="text-gray-500">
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
        <Box
          className="mt-4 block sm:hidden !overflow-y-auto md:!h-[calc(100vh-365px)] hide-scrollbar"
          style={{
            overscrollBehaviorY: "none",
            WebkitOverflowScrolling: "auto",
          }}
        >
          <PFTable
            isLoading={isLoading}
            tableContainerClassName="hide-scrollbar md:!h-[calc(100vh-365px)]"
            tableData={tableData}
            emptyState={tableEmptyState}
            bodyRowClassName="h-full hide-scrollbar"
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
        </Box>
      </div>

      <RequestMealCreditModal
        isOpen={isRequestCredit}
        onClose={() => setIsRequestCredit(false)}
        onSuccess={() => {
          setIsRequestCredit(false);
          setIsCreditRequestSuccessful(true);
        }}
      />
      <SuccessModal
        image={successImage}
        buttonText="Close"
        title="Request submitted successfully. You'll be notified when this is approved"
        isOpen={isCreditRequestSuccessful}
        onClose={() => {
          setIsCreditRequestSuccessful(false);
        }}
      />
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

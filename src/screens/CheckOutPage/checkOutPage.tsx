"use client";
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import useCheckOutPageUtils from "./checkOutPageUtils";
import PaymentCard from "./components/PaymentCard";
import useUser from "@/utils/useUser";
import { CashViewer } from "@/components/CashViewer";
import { PFButton } from "@/components/PFButton";
import EmptyState from "@/assets/svg/orders-empty.svg";

const CheckOutPage = () => {
  const { isAdmin } = useUser();
  const {
    headers,
    formatTableData,
    employeeHeaders,
    initializeTransaction,
    setIsWindowReady,
  } = useCheckOutPageUtils();
  const responseData = formatTableData();
  const [stateTableData, setStateTableData] = useState(
    responseData.slice(0, ITEMS_PER_PAGE)
  );
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    const { page, rowsPerPage } = data;

    const startIndex = (page - 1) * rowsPerPage;

    const pageData = stateTableData.slice(startIndex, startIndex + rowsPerPage);
    setStateTableData(pageData);
  };

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No checkout
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        You don’t have any order checkout yet.
      </Typography>
    </div>
  );

  // useEffect(() => {
  //   setStateTableData(stateTableData.slice(0, ITEMS_PER_PAGE));
  // }, [responseData]);

  console.log(stateTableData);

  return (
    <>
      {isAdmin ? (
        <div>
          <Typography className=" mb-4 text-lg !font-cormorant font-bold">
            Order checkout
          </Typography>
          <div className="flex flex-row gap-x-6 sm:flex-col sm:h-[calc(100vh-200px)] sm:overflow-y-auto sm:gap-y-6">
            <Box className="basis-[75%] sm:basis-[65%]">
              <div className=" h-[70vh] sm:h-full">
                <PFTable
                  className="!font-jost h-[calc(100vh-250px)] sm:h-full overflow-y-auto"
                  // tableData={stateTableData}
                  headers={headers}
                  emptyState={tableEmptyState}
                  isCondense
                  isCollapse
                  isCellCustomized
                  headerRowClassName="!h-6"
                  headerCellClassName="py-[6px] text-start px-4 text-xs"
                  bodyCellClassName="text-start border-b border-solid border-badgeBg !font-jost !py-2 !px-4 text-xs"
                  hasMore={responseData?.length > ITEMS_PER_PAGE}
                  initRowsPagePage={ITEMS_PER_PAGE}
                  onPageChange={onPageChange}
                  totalItems={responseData?.length}
                  customCellClassName="text-end"
                />
              </div>
            </Box>
            <Box className="basis-[25%] h-[70vh] sm:h-[calc(100vh-730px)] sm:basis-[35%]">
              <div className=" h-[70vh] sm:h-full">
                <PaymentCard handlePay={() => setIsWindowReady(true)} />
              </div>
            </Box>
          </div>
        </div>
      ) : (
        <div>
          <Typography className="text-lg !font-cormorant font-bold">
            Checkout
          </Typography>
          <Typography className="text-xs p-2 bg-yellowInfo rounded-lg mb-3">
            You have to make a payment for an order before your business admin
            can checkout
          </Typography>
          <div className="flex flex-row gap-x-6 sm:flex-col sm:gap-y-3 sm:h-[calc(100vh-250px)]">
            <Box className="basis-[75%] sm:basis-[50%] h-[calc(100vh-230px)] sm:h-[250px]">
              <PFTable
                className="!font-jost h-[calc(100vh-250px)] sm:h-[250px] overflow-y-auto"
                // tableData={employeeFormatData}
                headers={employeeHeaders}
                isCondense
                isCollapse
                isCellCustomized
                headerRowClassName="!h-6"
                headerCellClassName="py-[6px] text-start px-4 text-xs"
                bodyCellClassName="text-start border-b border-solid border-badgeBg !font-jost !py-2 !px-4 text-xs"
                hasMore={responseData?.length > ITEMS_PER_PAGE}
                initRowsPagePage={ITEMS_PER_PAGE}
                onPageChange={onPageChange}
                totalItems={responseData?.length}
                customCellClassName="text-end"
                bodyRowClassName="sm:h-[180px]"
              />
            </Box>
            <Box className="basis-[25%] sm:basis-[50%] flex flex-col gap-y-3 h-[calc(100vh-230px)] sm:h-[200px] overflow-y-auto">
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Order date
                  </Typography>
                  <Typography className="font-medium text-xs">--</Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery days
                  </Typography>
                  <Typography className="font-medium text-xs">--</Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery window
                  </Typography>
                  <Typography className="font-medium text-xs">--</Typography>
                </div>
              </div>
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Total amount
                  </Typography>
                  <CashViewer
                    amount={0}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Management&apos;s payment
                  </Typography>
                  <CashViewer
                    amount={0}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Balance due
                  </Typography>
                  <CashViewer
                    amount={0}
                    valueClassName="font-medium text-textColor"
                    symbolClassName="font-medium text-textColor"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-white p-3">
                <PFButton className="w-full" onClick={initializeTransaction}>
                  Pay now
                </PFButton>
              </div>
            </Box>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckOutPage;

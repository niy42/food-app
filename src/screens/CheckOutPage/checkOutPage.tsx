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

const CheckOutPage = () => {
  const { isAdmin } = useUser();
  const { headers, formatTableData, employeeFormatData, employeeHeaders } =
    useCheckOutPageUtils();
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

  // useEffect(() => {
  //   setStateTableData(stateTableData.slice(0, ITEMS_PER_PAGE));
  // }, [responseData]);

  return (
    <>
      {isAdmin ? (
        <div>
          <Typography className=" mb-4 text-lg !font-cormorant font-bold">
            Order #00001 checkout
          </Typography>
          <div className="flex flex-row gap-x-6">
            <Box className="basis-[75%] ">
              <div className=" h-[70vh]">
                <PFTable
                  className="!font-jost h-[calc(100vh-250px)] overflow-y-auto"
                  tableData={stateTableData}
                  headers={headers}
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
            <Box className="basis-[25%] h-[70vh]">
              <div className=" h-[70vh]">
                <PaymentCard />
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
          <div className="flex flex-row gap-x-6">
            <Box className="basis-[75%] h-[calc(100vh-230px)]">
              <PFTable
                className="!font-jost h-[calc(100vh-250px)] overflow-y-auto"
                tableData={employeeFormatData}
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
              />
            </Box>
            <Box className="basis-[25%] flex flex-col gap-y-3 h-[calc(100vh-230px)] overflow-y-auto">
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Order date
                  </Typography>
                  <Typography className="font-medium text-xs">
                    Mon, 24th June, 2025
                  </Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery days
                  </Typography>
                  <Typography className="font-medium text-xs">
                    Mon, Wed, Fri
                  </Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery window
                  </Typography>
                  <Typography className="font-medium text-xs">
                    Lunch (12pm - 4pm)
                  </Typography>
                </div>
              </div>
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Total amount
                  </Typography>
                  <CashViewer
                    amount={4000}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Management&apos;s payment
                  </Typography>
                  <CashViewer
                    amount={4000}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Balance due
                  </Typography>
                  <CashViewer
                    amount={2000}
                    valueClassName="font-medium text-textColor"
                    symbolClassName="font-medium text-textColor"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-white p-3">
                <PFButton className="w-full">Pay now</PFButton>
              </div>
            </Box>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckOutPage;

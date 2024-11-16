"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/screens/MemberDetails/component/profileCard";
import { Box, Typography } from "@mui/material";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import useCheckOutPageUtils from "./checkOutPageUtils";
import PaymentCard from "./components/PaymentCard";

const CheckOutPage = () => {
  const { headers, tableData } = useCheckOutPageUtils();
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

  return (
    <div>
      <Typography className=" mb-4 text-lg !font-cormorant font-bold">
        Order #00001 checkout
      </Typography>
      <div className="flex flex-row gap-x-6">
        <Box className="basis-[75%] ">
          <div className=" h-[70vh]">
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
        </Box>
        <Box className="basis-[25%] h-[70vh]">
          <div className=" h-[70vh]">
            <PaymentCard />
          </div>
        </Box>
      </div>
    </div>
  );
};

export default CheckOutPage;

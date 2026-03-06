/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import ProfileCard from "./component/profileCard";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import { PFTable } from "@/components/PFTable";
import { ITEMS_PER_PAGE } from "@/constants";
import useMemberDetailsUtils from "./memberDetailsUtils";
//import { appendQueryParams } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useRouter } from "next/navigation";

import EmptyState from "@/assets/svg/empty-orders-state.svg";

function MemberDetails() {
  const { headers, tableData, teamMember } = useMemberDetailsUtils();
  const router = useRouter();

  // const [customTableData, setTableData] = useState(
  //   tableData.slice(0, ITEMS_PER_PAGE)
  // );
  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    const { page, rowsPerPage } = data;

    const startIndex = (page - 1) * rowsPerPage;

    const pageData = tableData.slice(startIndex, startIndex + rowsPerPage);
    // setTableData(pageData);
  };

  // useEffect(() => {
  //   setTableData(tableData.slice(0, ITEMS_PER_PAGE));
  // }, [tableData]);

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No orders
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        Team member does not have any orders yet.
      </Typography>
    </div>
  );

  return (
    <div className="flex flex-row gap-x-6">
      <Box className="basis-[25%] h-[70vh]">
        <Typography className="mb-4">
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              router.back();
            }}
            className=" text-textColor flex gap-2 items-center"
          >
            <KeyboardBackspaceIcon className="text-sm" />
            <span className="text-lg !font-cormorant font-bold">Back</span>
          </Link>
        </Typography>
        <div className=" h-full">
          <ProfileCard teamMember={teamMember!} />
        </div>
      </Box>
      <Box className="basis-[75%] ">
        <Typography className=" mb-4 text-lg !font-cormorant font-bold">
          Order History
        </Typography>
        <div className="h-full">
          <PFTable
            className="!font-jost overflow-y-auto"
            tableClassName="h-dvh rounded-lg"
            tableContainerClassName="rounded-lg"
            // tableData={tableData}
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
            emptyState={tableEmptyState}
          />
        </div>
      </Box>
    </div>
  );
}

export default MemberDetails;

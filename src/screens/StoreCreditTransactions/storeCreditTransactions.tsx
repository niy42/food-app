/* eslint-disable @typescript-eslint/no-unused-vars */
import { Typography } from "@mui/material";
import EmptyState from "@/assets/svg/orders-empty.svg";
import { PFTable } from "@/components/PFTable";
import useStoreCreditTransactions from "./hooks/useStoreCreditTransactions";
import { ITEMS_PER_PAGE } from "@/constants";
import { BDTextField } from "@/components/FormFields/BDTextField";
import classNames from "classnames";
import styles from "./storeCreditTransactions.module.css";
import { PFDatePicker } from "@/components/PFDatePicker";

export const StoreCreditTransactions = () => {
  const { headers, formInstance, tableData } = useStoreCreditTransactions();

  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    // const { page, rowsPerPage } = data;
    // const startIndex = (page - 1) * rowsPerPage;
    // const pageData = [].slice(startIndex, startIndex + rowsPerPage);
    // setTableData(pageData);
  };

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
        No transaction
      </Typography>
      <Typography className=" text-center text-xs font-medium text-textColor">
        You don’t have any credit note transaction yet.
      </Typography>
    </div>
  );

  return (
    <div
      className={classNames(
        "bg-white h-full w-full rounded-2xl p-4",
        styles.storeCreditRoot
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <Typography className="font-bold !font-cormorant">
            Meal Credit
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            View your meal credit history to see used credits and covered meals.
          </Typography>
        </div>
        <div className="flex items-center gap-5 w-1/2">
          <BDTextField
            name="search"
            className={classNames(
              "flex-1 w-full h-10 bg-white rounded-md border border-solid border-badgeBg"
            )}
            control={formInstance?.control}
            placeholder="Search"
            inputClasses="z-[9999] h-8"
            isSearch
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "100% !important",
              },
            }}
          />
         <div className="min-w-40">
           <PFDatePicker />
         </div>
        </div>
      </div>
      <div className="mt-4">
        <PFTable
          className=" h-[calc(100vh-250px)] sm:h-[calc(100vh-350px)] overflow-y-auto sm:hidden"
          tableData={tableData}
          emptyState={tableEmptyState}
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
            <Typography className=" text-center text-xs text-textColor">
              You don’t have any credit note transaction yet.
            </Typography>
          </div>
        </div> */}
      </div>
    </div>
  );
};

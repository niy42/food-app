/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable max-lines */
"use client";

import React, { ReactNode, useCallback, useState } from "react";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  Box,
  CircularProgress,
  createTheme,
  Pagination,
  PaginationItem,
  PaginationRenderItemParams,
  Table as MUITable,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  ThemeProvider,
} from "@mui/material";
import {
  InfiniteData,
  InfiniteQueryObserverResult,
} from "@tanstack/react-query";

import classNames from "classnames";

import { ITEMS_PER_PAGE } from "../../constants";

type TableData = ReactNode | Record<string, ReactNode>;
interface TableProps {
  isCollapse?: boolean;
  isCondense?: boolean;
  isCellCustomized?: boolean;
  notPaginated?: boolean;
  headers?: Array<ReactNode>;
  tableData?: TableData[];
  rowsPerPageList?: number[];
  initRowsPagePage?: number;
  initPage?: number;
  isLoading?: boolean;
  isFetching?: boolean;
  headerMarginBottom?: number;
  headerRowClassName?: string;
  headerCellClassName?: string;
  bodyRowClassName?: string;
  bodyCellClassName?: string;
  bodyMarginButton?: string;
  tableClassName?: string;
  tableContainerClassName?: string;
  paginationRowClassName?: string;
  arialLabel?: string;
  emptyState?: ReactNode;

  totalItems?: number;
  hasMore?: boolean;
  onRowClick?: (rowData: TableData, rowIndex: number) => void;
  onPageChange?: (_: { page: number; rowsPerPage: number }) => void;
  selectableRows?: boolean;
  onRowSelect?: (row: TableData, selected: boolean, rowIndex: number) => void;
  onLoadMore?: () => Promise<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    InfiniteQueryObserverResult<InfiniteData<any, any>, Error>
  >;
  className?: string;
  customCellClassName?: string;
}

const tableTheme = createTheme({
  palette: { primary: { main: "#003df6" } },
});

export const PFTable: React.FC<TableProps> = ({
  rowsPerPageList = [ITEMS_PER_PAGE, 25, 50],
  initRowsPagePage,
  notPaginated,
  isCondense,
  isCollapse,
  isCellCustomized,
  initPage = 0,
  headers = [],
  tableData = [],
  headerRowClassName,
  headerCellClassName,
  bodyRowClassName,
  bodyCellClassName,
  headerMarginBottom = 20,
  bodyMarginButton = 20,
  tableClassName,
  tableContainerClassName,
  paginationRowClassName,
  onPageChange,
  onRowClick,
  arialLabel,
  isLoading,
  isFetching,
  onRowSelect,
  selectableRows,
  totalItems,
  hasMore,
  onLoadMore,
  className,
  customCellClassName,
  emptyState,
}) => {
  const [currentPage, setPage] = React.useState(initPage);
  const [selectedRow, setSelectedRow] = useState<number>(-1);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [rowsPerPage, setRowsPerPage] = useState(
    initRowsPagePage || rowsPerPageList?.[0]
  );
  console.log(tableData.length);
  console.log(totalItems);
  console.log(rowsPerPage);
  console.log(Math.ceil((totalItems || tableData.length) / rowsPerPage));
  const handlePageChange = useCallback(
    (_: React.ChangeEvent<unknown>, page: number) => {
      if (page > currentPage && hasMore) {
        onLoadMore?.();
      }

      onPageChange?.({ page, rowsPerPage });
      setPage(page - 1);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentPage, hasMore, onLoadMore]
  );

  const handlerRowClick = (row: TableData, index: number) => {
    setSelectedRow((prev) => (prev === index ? -1 : index));
    onRowSelect?.(row, selectedRow !== index, index);
    onRowClick?.(row, index);
  };

  // function getShowingInfo() {
  //   const total = tableData.length;
  //   const start = rowsPerPage * currentPage + 1;

  //   let end = rowsPerPage > total ? total : rowsPerPage * (currentPage + 1);
  //   end = totalItems ? Math.min(totalItems, end) : end;

  //   return `Showing ${start} to ${end} of ${totalItems || total} entries`;
  // }

  const rows = tableData;

  const renderPaginationItem = (item: PaginationRenderItemParams) => (
    <PaginationItem
      slots={{
        previous: () => "Previous",
        next: () => "Next",
      }}
      {...item}
      className={classNames("!rounded-0 !border-0 !border-none !h-10", {
        "!bg-skyblue text-dark !rounded-l-lg !w-20": item.type === "previous",
        "!bg-skyblue !text-dark rounded-r-lg !w-16": item.type === "next",
        "!bg-primary50 !text-warning600  !w-10": item.selected,
        "!bg-skyblue text-dark  !w-10":
          item.type !== "previous" && item.type !== "next" && !item.selected,
      })}
    />
  );

  const handlePrevPage = (value: number) => {
    if (currentPage >= 1) {
      setPage(value - 1);
      onPageChange?.({ page: value, rowsPerPage });
    }
  };

  const handleNextPage = (value: number) => {
    console.log(value);
    console.log(totalItems);
    console.log(rowsPerPage);
    if (totalItems && totalItems > 0 && value * rowsPerPage <= totalItems) {
      setPage(value);
      onPageChange?.({ page: value + 1, rowsPerPage });
    }
  };

  const ComposedTableRow = ({
    cellsMap,
    rowIndex,
  }: {
    cellsMap: TableData;
    rowIndex: number;
  }) => {
    const cells = Object.values(cellsMap || []);

    return (
      <>
        <TableRow
          onClick={() => handlerRowClick(cellsMap, rowIndex)}
          className={classNames(
            "bg-white rounded-lg hover:bg-white-offset01 cursor-pointer",
            {
              "h-20": !isCondense,
              "!border-2 border-black":
                selectableRows && selectedRow === rowIndex,
            },
            bodyRowClassName
          )}
        >
          {cells.map((value, i) => (
            <TableCell
              key={i}
              className={classNames(
                "!border-0 !text-base  !text-textColorGray900",
                {
                  "rounded-l-2xl ": i === 0 && !isCondense && !isCollapse,
                  "rounded-r-2xl":
                    i === headers.length - 1 && !isCondense && !isCollapse,
                },
                bodyCellClassName,
                { customCellClassName: isCellCustomized && i === 3 }
              )}
            >
              {value}
            </TableCell>
          ))}
        </TableRow>
        {!isCondense && !isCollapse && (
          <TableRow key={`collapse-condense-row-${rowIndex}`}>
            <TableCell
              className={`!p-0 h-[${bodyMarginButton}px] !border-0 !text-transparent`}
            >
              .
            </TableCell>
          </TableRow>
        )}
      </>
    );
  };

  return (
    <ThemeProvider theme={tableTheme}>
      <Box
        className={classNames(
          "table-wrapper relative items-center flex flex-col",
          className
        )}
      >
        {isFetching && !!rows.length && (
          <Box className="absolute flex items-center justify-center rounded-full border-grey-lighten border-4 border-solid top-14 box-border bg-grey-lighten">
            <CircularProgress thickness={4} size={30} />
          </Box>
        )}
        <TableContainer
          component={Box}
          className={classNames("shadow-none w-full", tableContainerClassName)}
        >
          <MUITable
            className={classNames("min-w-full bg-transparent ", tableClassName)}
            aria-label={arialLabel || "Table"}
          >
            {!!headers.length && (
              <TableHead className="">
                <TableRow
                  className={classNames(
                    "!border-0 bg-tableGrey ",
                    { "h-20": !isCondense },
                    headerRowClassName
                  )}
                >
                  {headers.map((value, i) => (
                    <TableCell
                      key={i}
                      className={classNames(
                        "!font-medium !text-textColorGray500 !text-sm",
                        {
                          "rounded-tl-2xl ":
                            i === 0 && !isCondense && !isCollapse,
                          "rounded-tr-2xl":
                            i === headers.length - 1 &&
                            !isCondense &&
                            !isCollapse,
                        },
                        headerCellClassName
                      )}
                    >
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
                {!isCondense && !isCollapse && (
                  <TableRow>
                    <TableCell
                      className={`!p-0 h-[${headerMarginBottom}px] !border-0 !text-transparent`}
                    >
                      .
                    </TableCell>
                  </TableRow>
                )}
              </TableHead>
            )}
            <TableBody>
              {rows.length === 0 && !isLoading && (
                <TableRow
                  key={-1}
                  className={classNames(
                    "bg-white rounded-lg h-96",
                    bodyRowClassName
                  )}
                >
                  <TableCell
                    colSpan={headers.length}
                    className={classNames(
                      "!border-0 !text-base  !text-dark !font-light !text-center",
                      { "rounded-2xl ": !isCondense && !isCollapse },
                      bodyCellClassName
                    )}
                  >
                    {emptyState || "No data to display"}
                  </TableCell>
                </TableRow>
              )}
              {isLoading && (
                <TableRow
                  key={-1}
                  className={classNames(
                    "bg-white rounded-lg h-96",
                    bodyRowClassName
                  )}
                >
                  <TableCell
                    colSpan={headers.length}
                    className={classNames(
                      "!border-0 !text-base  !text-dark !font-light !text-center",
                      { "rounded-2xl ": !isCondense && !isCollapse },
                      bodyCellClassName
                    )}
                  >
                    <CircularProgress thickness={4} size={30} />
                    <p>Getting data ...</p>
                  </TableCell>
                </TableRow>
              )}
              {rows?.length > 0 &&
                !isLoading &&
                rows.map((cellsMap, index) => (
                  <ComposedTableRow
                    key={index}
                    rowIndex={index}
                    cellsMap={cellsMap}
                  />
                ))}
            </TableBody>
          </MUITable>
          {!notPaginated && !!rows.length && (
            <MUITable>
              <TableFooter>
                <TableRow
                  className={classNames(
                    "bg-white rounded-lg !border-0",
                    {
                      "h-20": !isCondense,
                    },
                    paginationRowClassName
                  )}
                >
                  {/* <TableCell
                    className={classNames("!border-0 !text-dark !font-[350]", {
                      "rounded-l-2xl": !isCondense && !isCollapse,
                    })}
                  >
                    <Box className="flex items-center space-x-3">
                      <Typography
                        variant="body2"
                        className=" !text-dark !font-[350]"
                      >
                        Show
                      </Typography>
                      <Select
                        value={rowsPerPage}
                        onChange={(event) => {
                          const selectedRowsCount = Number(
                            event.target.value || ITEMS_PER_PAGE
                          );

                          setRowsPerPage(selectedRowsCount);
                          onPageChange?.({
                            page: currentPage,
                            rowsPerPage: selectedRowsCount,
                          });
                        }}
                        variant="filled"
                        className="table-pagination-select"
                        IconComponent={ExpandMoreIcon}
                      >
                        {rowsPerPageList.map((val) => (
                          <MenuItem
                            key={val}
                            value={val}
                            className="!text-dark"
                          >
                            {val}
                          </MenuItem>
                        ))}
                      </Select>
                      <Typography
                        variant="body2"
                        className=" !text-dark  !font-[350]"
                      >
                        per page
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell className="!border-0 !text-dark  !font-[350]">
                    {getShowingInfo()}
                  </TableCell> */}
                  <TableCell
                    className={classNames("!border-0 !text-dark !font-[350]", {
                      "rounded-r-2xl": !isCondense && !isCollapse,
                    })}
                  >
                    <div className="flex flex-row items-center justify-between">
                      {/* <Pagination
                        page={currentPage + 1}
                        variant="outlined"
                        shape="rounded"
                        classes={{ ul: "space-x-1 " }}
                        /> */}
                      <button
                        className="px-[10px] py-1 border border-otpBorder border-solid rounded-full flex flex-row gap-x-[6px] items-center justify-start"
                        onClick={() => handlePrevPage(currentPage)}
                      >
                        <ArrowBackIcon className="text-sm" />
                        Previous
                      </button>
                      <Pagination
                        renderItem={renderPaginationItem}
                        count={Math.ceil(
                          (totalItems || tableData.length) / rowsPerPage
                        )}
                        onChange={handlePageChange}
                        defaultPage={currentPage + 1}
                        page={currentPage + 1}
                        boundaryCount={2}
                        siblingCount={0}
                        shape="rounded"
                        hideNextButton
                        hidePrevButton
                      />
                      <button
                        className="px-[10px] py-1 border border-otpBorder border-solid rounded-full flex flex-row gap-x-[6px] items-center justify-start"
                        onClick={() => handleNextPage(currentPage + 1)}
                      >
                        Next
                        <ArrowForwardIcon className="text-sm" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              </TableFooter>
            </MUITable>
          )}
        </TableContainer>
      </Box>
    </ThemeProvider>
  );
};

import { ITEMS_PER_PAGE } from "@/constants";
import { Box } from "@mui/material";
import classNames from "classnames";
import React, { FC } from "react";

interface PaginationProps {
  totalCount?: number;
  offset?: number;
  limit?: number;
  activePage?: number;
  onChange?: (event: {offset: number; limit: number; page: number}) => void;
}

export const Pagination: FC<PaginationProps> = ({
  totalCount = 0,
  offset = 0,
  limit = ITEMS_PER_PAGE,
  activePage,
  onChange
}) => {
  const pages = Math.ceil(totalCount / limit); // Total pages
 const pageNumber = Math.floor(offset / limit) + 1;
  const currentPage  = activePage || pageNumber;
  const handlePageChange = (page: number) => {
  const offset = (page - 1) * limit;
  onChange?.({ offset, limit, page });
};

  return (
    <Box className="mx-auto w-fit mt-3 lg:my-2">
      <ul className="flex items-center gap-2 h-10 text-base">
        {/* Previous */}
        <li>
          <button
            onClick={() => {
              if (currentPage <= 1) return;
              handlePageChange(currentPage - 1);
            }}
            className="flex items-center shadow-deep justify-center px-4 h-10 text-gray-500 bg-white border border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700"
          >
            <span className="sr-only">Previous</span>
            <svg
              className="w-3 h-3 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 1 1 5l4 4"
              />
            </svg>
          </button>
        </li>

        {/* Page Numbers */}
        {[...Array(pages)].map((_, index) => {
          const page = index + 1;

          // Show current ±2 pages, always show first & last
          if (
            page === 1 ||
            page === pages ||
            (page >= currentPage - 2 && page <= currentPage + 2)
          ) {
            return (
              <li key={index}>
                <button
                  className={classNames("flex shadow-deep rounded-md items-center justify-center px-4 h-10 text-gray-800 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700", currentPage === page ? "!bg-[#F18313] !text-[#FFF]" : '')}

                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              </li>
            );
          }

          // Render ellipsis where appropriate
          if (
            (page === currentPage - 3 && page > 1) ||
            (page === currentPage + 3 && page < pages)
          ) {
            return (
              <li key={index}>
                <span className="px-2">...</span>
              </li>
            );
          }

          return null;
        })}

        {/* Next */}
        <li>
          <button
            onClick={() => {
              if (currentPage >= pages) return;
              handlePageChange(currentPage + 1);
            }}
            className="flex shadow-deep items-center justify-center px-4 h-10  text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700"
          >
            <span className="sr-only">Next</span>
            <svg
              className="w-3 h-3 rtl:rotate-180"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m1 9 4-4-4-4"
              />
            </svg>
          </button>
        </li>
      </ul>
    </Box>
  );
};

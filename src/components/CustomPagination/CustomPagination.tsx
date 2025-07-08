import React from "react";
import classNames from "classnames";

interface CustomPaginationProps {
  count: number;
  page: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
  count,
  page,
  onPageChange,
  className,
}) => {
  const totalPages = Math.max(1, count);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, page - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage === totalPages) {
      startPage = Math.max(1, totalPages - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (startPage > 1) {
      pages.unshift("...");
      pages.unshift(1);
    }
    if (endPage < totalPages) {
      pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  const handlePageClick = (pageNum: number | string) => {
    if (typeof pageNum === "number") {
      onPageChange(pageNum);
    }
  };

  return (
    <div
      className={classNames(
        "flex justify-center items-center gap-1.5",
        className
      )}
    >
      {/* Previous Button */}
      <button
        onClick={() => handlePageClick(page - 1)}
        disabled={page === 1}
        className={classNames(
          "!h-10 !w-20 !rounded-l-lg !text-sm !font-medium !border-0",
          page === 1
            ? "!bg-gray-200 !text-gray-400 !cursor-not-allowed"
            : "!bg-sky-100 !text-gray-600"
        )}
      >
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex gap-1">
        {getPageNumbers().map((pageNum, index) => (
          <button
            key={index}
            onClick={() => handlePageClick(pageNum)}
            disabled={pageNum === "..." || pageNum === page}
            className={classNames(
              "!h-10 !w-10 !text-xs !font-medium !border-0 !rounded-lg",
              pageNum === page
                ? "!bg-primary50 !text-warning600"
                : pageNum === "..."
                ? "!bg-transparent !text-gray-600 !cursor-default"
                : "!text-gray-600"
            )}
          >
            {pageNum}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={() => handlePageClick(page + 1)}
        disabled={page === totalPages}
        className={classNames(
          "!h-10 !w-20 !rounded-r-lg !text-sm !font-medium !border-0",
          page === totalPages
            ? "!bg-gray-200 !text-gray-400 !cursor-not-allowed"
            : "!bg-sky-100 !text-gray-600"
        )}
      >
        Next
      </button>
    </div>
  );
};

export default CustomPagination;

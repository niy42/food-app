import { useState } from "react";
import { Box, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MobileProfileCard from "./mobileProfileCard";
import EmptyState from "@/assets/svg/orders-empty.svg";
import classNames from "classnames";
import { AllCheckoutData } from "@/types/local.types";

const cardEmptyState = (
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

const AllCheckoutDataToggle = ({
  allCheckoutData,
}: {
  allCheckoutData: AllCheckoutData;
}) => {
  const [isCheckoutExpanded, setIsCheckoutExpanded] = useState(false);

  const handleCheckoutToggle = () => {
    setIsCheckoutExpanded((prev) => !prev);
  };

  return (
    <Box
      className={classNames("sm:block hidden w-full relative -z-[999px]", {
        "mb-3": isCheckoutExpanded,
      })}
    >
      <Box
        className={classNames(
          { "mb-2": !isCheckoutExpanded },
          "flex relative top-2 rounded-lg items-center justify-between mb-5 cursor-pointer p-6 bg-white"
        )}
        onClick={handleCheckoutToggle}
        role="button"
        aria-expanded={isCheckoutExpanded}
        aria-label="Toggle checkout details"
      >
        <Typography className="absolute left-4 !font-cormorant !text-lg">
          Checkout Details
        </Typography>
        <div className="absolute right-4">
          <Box
            className={`transform transition-transform duration-300 ease-in-out hover:scale-110 ${
              isCheckoutExpanded ? "rotate-180" : "rotate-0"
            }`}
          >
            <ExpandMoreIcon
              className="text-textColorGray900"
              sx={{ fontSize: 20 }}
            />
          </Box>
        </div>
      </Box>
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isCheckoutExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 invisible"
        } overflow-hidden`}
      >
        <div className="overflow-hidden flex flex-col space-y-3 z-10">
          {Array.isArray(allCheckoutData) && allCheckoutData.length > 0
            ? allCheckoutData.map((item, index) => (
                <MobileProfileCard key={index} checkout={item} />
              ))
            : cardEmptyState}
        </div>
      </div>
    </Box>
  );
};

export default AllCheckoutDataToggle;

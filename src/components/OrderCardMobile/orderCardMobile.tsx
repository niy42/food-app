/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, IconButton, Typography } from "@mui/material";
import MoreOption from "@/assets/svg/more-Options.svg";
import { CashViewer } from "../CashViewer";
import { NAIRA, orderStatusColors } from "@/utils/constants";
import { PFBadge } from "../PFBadge/pfBadge";
import { capitalizeFirstLetter, dateFormatter } from "@/utils/helpers";
import { FC, useCallback } from "react";
import { DropdownOptionProps, PFDropdown } from "../PFDropdown";
import OrderIcon from "@/assets/svg/order.svg";
import CancelIcon from "@/assets/svg/shopping-cart-grey.svg";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
interface OrderCardMobileProps {
  status: string;
  date: string;
  amount?: number;
  orderId?: number;
  id?: number;
  onOpenCancelOrder?: () => void;
}

export const OrderCardMobile: FC<OrderCardMobileProps> = ({
  status,
  amount,
  date,
  orderId,
  id,
  onOpenCancelOrder,
}) => {
  const { handleNavigation } = usePush();

  const dropdownOptions = useCallback(
    (id: number, status: string) => [
      {
        name: "View order",
        value: "View order",
        component: (
          <button
            className="w-full flex flex-row items-center justify-start text-xs font-medium text-textSecondaryGrey gap-x-2"
            onClick={() =>
              handleNavigation(`${DashboardRoutes.orderDetails}/${id}`)
            }
          >
            <OrderIcon className="text-xs" />
            View order
          </button>
        ),
        endIcon: <span />,
      },
      status === "ongoing" && {
        name: "Cancel order",
        value: "Cancel order",
        component: (
          <button
            className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2 text-error500"
            onClick={onOpenCancelOrder}
          >
            <CancelIcon />
            Cancel order
          </button>
        ),
        endIcon: <span />,
      },
    ],
    [handleNavigation]
  );

  const options = dropdownOptions(id as number, status);

  return (
    <Box className="w-full p-2 bg-white rounded-md shadow-lg">
      <Box className="flex items-center justify-between">
        <Typography className="sm:!text-sm">{`Order #${orderId}`}</Typography>

        <PFDropdown
          options={options as DropdownOptionProps<string>}
          triggerComponent={
            <IconButton>
              <MoreOption />
            </IconButton>
          }
          itemClassName="!px-0 !py-0"
          itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
          alignDialog={{
            vertical: "bottom",
            horizontal: "right",
          }}
          offset={{
            horizontal: 100,
          }}
        />
      </Box>
      <Box className="">
        <CashViewer
          amount={amount}
          currencySymbol={NAIRA}
          symbolClassName="!text-lg sm:!text-sm !font-[500]"
          valueClassName="!text-lg sm:!text-sm !font-[500]"
        />
      </Box>
      <Box className="flex justify-between min-h-5 items-center mt-2">
        <Typography className="!opacity-50 sm:!text-sm">
          {dateFormatter(date)}
        </Typography>

        <PFBadge
          className={`${
            orderStatusColors(status)?.badge
          } px-[6px] sm:!text-sm flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
        >
          <span
            className={`${
              orderStatusColors(status)?.dot
            } h-[6px] w-[6px] rounded-full`}
          />
          {capitalizeFirstLetter(status)}
        </PFBadge>
      </Box>
    </Box>
  );
};

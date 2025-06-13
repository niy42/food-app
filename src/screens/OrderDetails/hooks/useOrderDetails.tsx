/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CashViewer } from "@/components/CashViewer";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFDropdown } from "@/components/PFDropdown";
import { Typography } from "@mui/material";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { useCallback, useEffect, useState } from "react";
import { usePush } from "@/utils/usePush";
import { getSingleOrder } from "@/service/order.service";
import useUser from "@/utils/useUser";
import { formatDateWithString } from "@/utils/helpers";
import { useParams } from "next/navigation";

const useOrderDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { orderId } = useParams()
  const [orderDetailsData, setOrderDetailsData] = useState<any | null>(null);
  const { handleNavigation } = usePush();
  const { isEmployee } = useUser();

  const onOpenModal = () => {
    setIsModalOpen(true);
  };

  const onCloseModal = () => {
    setIsModalOpen(false);
  };

  const triggerComponent = (
    <button className="h-5 w-5 flex items-center justify-center">...</button>
  );

  const dropdownOptions = [
    {
      name: "Remove order",
      value: "Remove order",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium text-textSecondaryGrey gap-x-2"
          onClick={onOpenModal}
        >
          Remove order
        </button>
      ),
      endIcon: <span />,
    },
  ];

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "bottom",
    horizontal: "right",
  };

  const offset: {
    vertical?: number;
    horizontal?: number;
  } = {
    horizontal: 100,
  };


  const tableData = [
    {
      0: (
        <>
          {isEmployee ? (
            <Typography className="text-xs text-textColor">
              {formatDateWithString(orderDetailsData?.createdAt || Date.now())}
            </Typography>
          ) : (
            <div className="flex flex-row gap-x-2 items-center">
              <PFAvatarVisual
                imageData={TableAvatar}
                className="w-8 h-8 rounded-full"
              />
              <Typography className="text-xs text-textColor font-medium">

                {`${orderDetailsData?.first_name ?? ""} ${
                  orderDetailsData?.last_name ?? ""
                }`}
              </Typography>
            </div>
          )}
        </>
      ),
      1: (
        <div className="flex flex-col gap-y-[3px] ">
          {orderDetailsData?.meals?.map((meal: string, index: number) => (
            <Typography className="text-xs text-textColor" key={index}>
              {meal}
            </Typography>
          ))}
        </div>
      ),
      2: (
        <CashViewer
          amount={orderDetailsData?.total_cost}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
      ),
      3: (
        <>
          {isEmployee ? (
            <Typography className="text-xs text-textColor font-medium">
              12pm - 4pm
            </Typography>
          ) : (
            <CashViewer
              amount={orderDetailsData?.total_cost}
              valueClassName="text-textColor text-xs"
              symbolClassName="text-textColor text-xs"
            />
          )}
        </>
      ),
      4: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={dropdownOptions}
            triggerComponent={triggerComponent}
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    },
  ];

  const headers = ["Name.", "Meal selected", "Amount paid", "Amount", ""];
  const employeeHeaders = [
    "Date.",
    "Meal ordered (Qty)",
    "Delivery window",
    "Amount",
    "",
  ];

  const handleFetchOrderById = useCallback(async () => {
    try {
      const { data } = await getSingleOrder({ orderId: +orderId as number });
      const orderMeal = {
        ...data,
        meals: data.checkoutItems?.map(
          (itemMeal: any) =>
            `${itemMeal?.pantryItem?.name} (${itemMeal?.quantity})`
        ),
      };
      console.log(orderMeal, '<=========--------');
      setOrderDetailsData(orderMeal);
    } catch (error) {
      console.log(error);
    }
  }, [orderId]);

  useEffect(() => {
    handleFetchOrderById();
  }, []);

  return {
    tableData,
    headers,
    onOpenModal,
    onCloseModal,
    isModalOpen,
    handleNavigation,
    orderDetailsData,
    employeeHeaders,
  };
};

export default useOrderDetails;

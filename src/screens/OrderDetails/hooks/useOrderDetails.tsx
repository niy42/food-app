/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CashViewer } from "@/components/CashViewer";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFDropdown } from "@/components/PFDropdown";
import { Box, ButtonBase, Typography } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { usePush } from "@/utils/usePush";
import { getSingleOrder } from "@/service/order.service";
import useUser from "@/utils/useUser";
import { capitalizeFirstLetter, formatDateWithString } from "@/utils/helpers";
import { useParams } from "next/navigation";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { NAIRA, orderStatusColors } from "@/utils/constants";

const useOrderDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { orderId } = useParams();
  const [orderDetailsData, setOrderDetailsData] = useState<any | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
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

  const dropdownOptions = (item: any) => [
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
    ...(item?.checkoutItems?.hasRated
      ? []
      : [
          {
            name: "Rate meal",
            value: "Rate meal",
            component: (
              <button className="w-full flex flex-row items-center justify-start text-xs font-medium text-textSecondaryGrey gap-x-2">
                Rate meal
              </button>
            ),
            endIcon: <span />,
          },
        ]),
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

  function onSelectOption(value: string, item: any) {
    switch (value) {
      case "Rate meal":
        setSelectedItem(item);
        break;

      default:
        break;
    }
  }

  const adminCheckout = orderDetailsData?.checkouts?.[0];
  const tableData = (
    isEmployee ? orderDetailsData?.checkoutItems : adminCheckout?.checkoutItems
  )?.map((item: any) => ({
    0: (
      <>
        {isEmployee ? (
          <Typography className="text-xs text-textColor">
            {formatDateWithString(item?.createdAt || Date.now())}
          </Typography>
        ) : (
          <div className="flex flex-row gap-x-2 items-center">
            <PFAvatarVisual
              imageData={item?.user?.avatarUrl}
              identityString={item?.user?.id}
              className="w-8 min-w-8 h-8 rounded-full"
            />
            <Typography className="text-xs text-textColor font-medium">
              {`${
                item?.user?.first_name ?? adminCheckout?.user?.first_name ?? ""
              } ${
                item?.user?.last_name ?? adminCheckout?.user?.last_name ?? ""
              }`}
            </Typography>
          </div>
        )}
      </>
    ),
    1: (
      <Box className="flex">
        <PFBadge
          className={`${
            orderStatusColors(item?.vendor_status)?.badge
          } px-[10px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
        >
          <span
            className={`${
              orderStatusColors(item?.vendor_status)?.dot
            } h-[6px] w-[6px] rounded-full`}
          />
          {capitalizeFirstLetter(item?.vendor_status || "")}
        </PFBadge>
      </Box>
    ),
    2: (
      <>
        {isEmployee ? (
          <Box>
            <Typography className="!text-xs !text-textColor">
              {`${item?.pantryItem?.name} (${item?.quantity})`}
            </Typography>
            <Box className="flex flex-wrap gap-1 max-w-[200px]">
              {item?.sides?.map((side: any, i: number) => (
                <ButtonBase
                  className="!text-[10px] !font-light !rounded-full !bg-[#feb82b50] !px-2"
                  key={i}
                >{`${side?.name}-${NAIRA}${side?.price}`}</ButtonBase>
              ))}
            </Box>
          </Box>
        ) : (
          <div className="flex flex-col gap-y-[3px] ">
            <Typography className="text-xs text-textColor">
              {item?.pantryItem?.business?.name}
            </Typography>
          </div>
        )}
      </>
    ),
    3: isEmployee ? (
      <Typography className="text-xs text-textColor font-medium">
        {orderDetailsData?.delivery_window?.[0]}
      </Typography>
    ) : (
      <div className="flex flex-col gap-y-[3px] ">
        <Typography className="text-xs text-textColor">
          {item?.pantryItem?.name}
        </Typography>
        <Box className="flex flex-wrap gap-1 max-w-[200px]">
          {item?.sides?.map((side: any, i: number) => (
            <ButtonBase
              className="!text-[10px] !font-light !rounded-full !bg-[#feb82b50] !px-2"
              key={i}
            >{`${side?.name}-${NAIRA}${side?.price}`}</ButtonBase>
          ))}
        </Box>
      </div>
    ),
    4: (
      <>
        {!isEmployee ? (
          <CashViewer
            amount={adminCheckout?.total_amount_paid}
            valueClassName="text-textColor text-xs"
            symbolClassName="text-textColor text-xs"
          />
        ) : (
          <CashViewer
            amount={item?.pantryItem?.price}
            valueClassName="text-textColor text-xs"
            symbolClassName="text-textColor text-xs"
          />
        )}
      </>
    ),
    5: isEmployee ? (
      <div className="!h-5 !w-5">
        <PFDropdown
          options={dropdownOptions(item)}
          triggerComponent={triggerComponent}
          onSelect={(event) => {
            onSelectOption(event, item);
          }}
          itemClassName="!px-0 !py-0"
          itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
          alignDialog={alignDialog}
          offset={offset}
        />
      </div>
    ) : (
      <CashViewer
        amount={item?.pantryItem?.price}
        valueClassName="text-textColor text-xs"
        symbolClassName="text-textColor text-xs"
      />
    ),
    6: !isEmployee && (
      <PFDropdown
        options={dropdownOptions(item)}
        triggerComponent={triggerComponent}
        onSelect={(event) => {
          onSelectOption(event, item);
        }}
        itemClassName="!px-0 !py-0"
        itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
        alignDialog={alignDialog}
        offset={offset}
      />
    ),
  }));

  const headers = [
    "Name",
    "status",
    "Vendor",
    "Meal selected",
    "Amount paid",
    "Amount",
    "",
  ];
  const employeeHeaders = [
    "Date.",
    "status",
    "Meal ordered (Qty)",
    "Delivery window",
    "Amount",
    "",
    "",
  ];

  const handleFetchOrderById = useCallback(async () => {
    try {
      const { data } = await getSingleOrder({ orderId: +orderId as number });

      setOrderDetailsData(data);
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
    selectedItem,
    onOpenModal,
    onCloseModal,
    isModalOpen,
    handleNavigation,
    setSelectedItem,
    orderDetailsData,
    employeeHeaders,
  };
};

export default useOrderDetails;

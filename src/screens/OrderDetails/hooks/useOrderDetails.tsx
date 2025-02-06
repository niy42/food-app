/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CashViewer } from "@/components/CashViewer";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFDropdown } from "@/components/PFDropdown";
import { Typography } from "@mui/material";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { useEffect, useState } from "react";
import { usePush } from "@/utils/usePush";
import { getBusinessOrders } from "@/service/order.service";

const useOrderDetails = ({ id }: { id: number | string }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { handleNavigation } = usePush();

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
        <div className="flex flex-row gap-x-2 items-center">
          <PFAvatarVisual
            imageData={TableAvatar}
            className="w-8 h-8 rounded-full"
          />
          <Typography className="text-xs text-textColor font-medium">
            Olivia Rhye
          </Typography>
        </div>
      ),
      1: (
        <div className="flex flex-col gap-y-[3px] ">
          <Typography className="text-xs text-textColor">
            Jollof Rice and Beef (2)
          </Typography>
          <Typography className="text-xs text-textColor">
            Fruit Salad (1)
          </Typography>
        </div>
      ),
      2: (
        <CashViewer
          amount={500}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
      ),
      3: (
        <CashViewer
          amount={1000}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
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
    {
      0: (
        <div className="flex flex-row gap-x-2 items-center">
          <PFAvatarVisual
            imageData={TableAvatar}
            className="w-8 h-8 rounded-full"
          />
          <Typography className="text-xs text-textColor font-medium">
            Olivia Rhye
          </Typography>
        </div>
      ),
      1: (
        <div className="flex flex-col gap-y-[3px] ">
          <Typography className="text-xs text-textColor">
            Jollof Rice and Beef (2)
          </Typography>
          <Typography className="text-xs text-textColor">
            Fruit Salad (1)
          </Typography>
        </div>
      ),
      2: (
        <CashViewer
          amount={500}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
      ),
      3: (
        <CashViewer
          amount={1000}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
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
    {
      0: (
        <div className="flex flex-row gap-x-2 items-center">
          <PFAvatarVisual
            imageData={TableAvatar}
            className="w-8 h-8 rounded-full"
          />
          <Typography className="text-xs text-textColor font-medium">
            Olivia Rhye
          </Typography>
        </div>
      ),
      1: (
        <div className="flex flex-col gap-y-[3px] ">
          <Typography className="text-xs text-textColor">
            Jollof Rice and Beef (2)
          </Typography>
          <Typography className="text-xs text-textColor">
            Fruit Salad (1)
          </Typography>
        </div>
      ),
      2: (
        <CashViewer
          amount={500}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
      ),
      3: (
        <CashViewer
          amount={1000}
          valueClassName="text-textColor text-xs"
          symbolClassName="text-textColor text-xs"
        />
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

  const handleFetchOrderById = async () => {
    try {
      const { data } = await getBusinessOrders();
      const fetchOrder = data.find((item: any) => item.id === Number(id));
      console.log(fetchOrder);
    } catch (error) {
      console.log(error);
    }
  };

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
  };
};

export default useOrderDetails;

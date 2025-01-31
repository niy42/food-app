/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import { CashViewer } from "@/components/CashViewer";
import { Box, Checkbox, Typography } from "@mui/material";
import { ITEMS_PER_PAGE, MEMBERS_CHECKOUT_TABLE_FIELDS } from "@/constants";
import { PFDropdown } from "@/components/PFDropdown";
import { DropdownOptionProps } from "@/utils/interfaces";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { EMPLOYEE_CHECKOUT_FIELDS } from "./checkout.constant";
import {
  fetchCheckout,
  getBusinessOrders,
  initializeOrderPayment,
  removeFromCheckout,
  verifyOrderPayment,
} from "@/service/order.service";
import PaystackPop from "@paystack/inline-js";
import { useToast } from "@/utils/useToast";
import DP from "@/assets/image/user-default.png";
import useUser from "@/utils/useUser";
import { appendQueryParams, removeUserSession } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import { truncateText } from "@/utils/helpers";

const useCheckOutPageUtils = () => {
  const { successToast, errorToast } = useToast();
  const { isEmployee, resetUserReduxData } = useUser();
  const { handleNavigation } = usePush();
  const [checkoutData, setCheckoutData] = useState([]);
  const [allCheckoutData, setAllCheckoutData] = useState<any>([]);
  const [checkoutTotalAmount, setCheckoutTotalAmount] = useState(0);
  const popup = new PaystackPop();

  const itemsPage = screen.width < 640 ? 5 : ITEMS_PER_PAGE;

  const triggerComponent = (
    <button className="h-5 w-5 flex items-center justify-center">...</button>
  );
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
    horizontal: -80,
  };

  const dropdownOptions = () => [
    {
      name: "Remove Order",
      value: "Remove Order",
      component: (
        <button className="text-center text-xs font-medium  text-textSecondaryGrey">
          Remove Order
        </button>
      ),
      endIcon: <span />,
    },
  ];

  const allChecked =
    !!allCheckoutData?.length &&
    allCheckoutData.every((checkedItem: any) => checkedItem.checked);

  // Handle toggling the main checkbox
  const handleToggleAll = () => {
    console.log(allCheckoutData);
    setAllCheckoutData(
      allCheckoutData.map((item: any) => ({ ...item, checked: !allChecked }))
    );
  };

  // Handle individual checkbox change
  const handleToggleItem = (id: number) => {
    console.log(allCheckoutData);
    console.log(
      allCheckoutData.map((item: any) => ({
        ...item,
        checked: item.id === id ? !item.checked : item.checked,
      }))
    );
    setAllCheckoutData(
      allCheckoutData.map((item: any) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const headers = [
    <Box className="flex gap-1 items-center" key={0}>
      <input
        checked={allChecked}
        onChange={(e) => handleToggleAll()}
        type="checkbox"
        className={`${isEmployee && "sm:hidden"}`}
      />
      <Typography className="text-xs font-medium">Name</Typography>
    </Box>,
    "Meals Selected(Qty)",
    "Amount paid",
    "Balance left",
    "",
  ];

  const formatTableData = ({
    dataItems,
    status,
  }: {
    dataItems: any;
    status?: "paid" | "pending";
  }) => {
    return dataItems.map((item: any) => {
      const dataStatus = status ? status : "";
      const options = dropdownOptions();
      return {
        0: (
          <div key={item.id} className="flex gap-2 items-center">
            <input
              className={`sm:hidden ${isEmployee && allChecked && "sm:block"}`}
              id={String(item.id)}
              checked={allChecked}
              type="checkbox"
            />
            <div className="flex gap-2 items-center">
              {isEmployee ? (
                <div>
                  <Typography className="text-sm !text-textColor">
                    {`${item?.pantryItem?.name || ""} (${item?.quantity})`}
                  </Typography>
                </div>
              ) : (
                <>
                  <PFAvatarVisual
                    className="rounded-full border border-solid border-textColor sm:hidden"
                    size={30}
                    imageLink={item.checkout.user.avatarUrl || DP}
                  />
                  <Typography className="text-sm !text-textColor sm:truncate sm:w-[50px]">
                    {`${item.checkout.user.first_name} ${item.checkout.user.last_name}`}
                  </Typography>
                </>
              )}
            </div>
          </div>
        ),
        1: isEmployee ? (
          <CashViewer
            className="text-xs"
            amount={item.pantryItem.price * item.quantity || 0}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ) : (
          <Typography className="text-xs !text-textColor">
            {`${item.pantryItem.name || ""} (${item.quantity})`}
          </Typography>
        ),
        3: (
          <CashViewer
            className="text-xs"
            amount={item.amountPaid || 0}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        4: (
          <CashViewer
            className="text-xs"
            amount={item.pantryItem.price * item.quantity || 0}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        5: (
          <div className="!h-5 !w-5">
            <PFDropdown
              options={options as DropdownOptionProps<string>}
              dialogWidth={160}
              dialogBodyClassName="!flex !justify-center text-center"
              dialogClassName=" text-center"
              triggerComponent={triggerComponent}
              itemClassName="  !px-0 !py-0"
              itemTextClassName=" ml-4 !py-[5px]"
              alignDialog={alignDialog}
              offset={offset}
              onSelect={() => handleRemoveFromCheckout(item)}
            />
          </div>
        ),
      };
    });
  };

  const employeeHeaders = [
    "Meal ordered (Qty)",
    "Total amount",
    "Management payment's",
    "Balance due",
    "",
  ];

  const employeeFormatData = EMPLOYEE_CHECKOUT_FIELDS.map((items, index) => {
    const options = dropdownOptions();
    return {
      0: (
        <div key={`products-${index}`}>
          {items.products.map((title, titleIndex) => (
            <Typography
              key={`product-${index}-${titleIndex}`}
              className="text-xs text-textColor"
            >
              {title}
            </Typography>
          ))}
        </div>
      ),
      1: (
        <CashViewer
          key={`totalAmount-${index}`}
          amount={items.totalAmount}
          valueClassName="text-xs text-textColor"
          symbolClassName="text-xs text-textColor"
        />
      ),
      2: (
        <CashViewer
          key={`mgtPay-${index}`}
          amount={items.mgtPay}
          valueClassName="text-xs text-textColor"
          symbolClassName="text-xs text-textColor"
        />
      ),
      3: (
        <CashViewer
          key={`balance-${index}`}
          amount={items.balance}
          valueClassName="text-xs text-textColor"
          symbolClassName="text-xs text-textColor"
        />
      ),
      4: (
        <div className="!h-5 !w-5">
          <PFDropdown
            options={options as DropdownOptionProps<string>}
            dialogWidth={160}
            dialogBodyClassName="!flex !justify-center text-center"
            dialogClassName=" text-center"
            triggerComponent={triggerComponent}
            itemClassName="  !px-0 !py-0"
            itemTextClassName=" ml-4 !py-[5px]"
            alignDialog={alignDialog}
            offset={offset}
          />
        </div>
      ),
    };
  });

  const fetchBusinessCheckout = async () => {
    try {
      const { data } = await fetchCheckout();
      console.log(data);
      const totalAmount = await data.reduce((total: any, item: any) => {
        const subTotal = item.pantryItem.price * item.quantity;
        return total + subTotal;
      }, 0);
      setCheckoutTotalAmount(totalAmount);
      const checkedFormatData = data.map((item: any) => ({
        ...item,
        checked: false,
      }));
      const filteredData = formatTableData({
        dataItems: checkedFormatData,
      });
      setAllCheckoutData(checkedFormatData);
      await setCheckoutData(filteredData.slice(0, itemsPage));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBusinessCheckout();
  }, []);

  // useEffect(() => {
  //   if (isWindowReady && typeof window !== "undefined") {
  //     setPopup(new PaystackPop());
  //     initializeTransaction();
  //   }
  // }, [isWindowReady]);

  const initializeTransaction = async () => {
    try {
      const { data } = await initializeOrderPayment();
      console.log(data);
      const { access_code, reference } = data;
      await popup.resumeTransaction(access_code);
      // successToast("Payments Successful!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
  };

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
  };

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: "employee" });
    }
    handleNavigation(link);
  };

  const handleRemoveFromCheckout = async (item: any) => {
    try {
      console.log(item);
      const reqData = {
        pantryItemId: item?.pantryItem?.id || 0,
        checkoutItemId: item?.id || 0,
      };
      await removeFromCheckout(reqData);
      successToast("Item removed from Cart");
    } catch (error) {
      console.log(error);
    }
  };

  return {
    headers,
    employeeFormatData,
    employeeHeaders,
    initializeTransaction,
    checkoutData,
    setCheckoutData,
    checkoutTotalAmount,
    logoutUser,
    navigateToSettings,
    itemsPage,
    allCheckoutData,
  };
};

export default useCheckOutPageUtils;

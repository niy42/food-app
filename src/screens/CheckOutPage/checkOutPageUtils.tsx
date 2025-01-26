/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import { CashViewer } from "@/components/CashViewer";
import { Box, Typography } from "@mui/material";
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

const useCheckOutPageUtils = () => {
  const { successToast } = useToast();
  const { isEmployee, resetUserReduxData } = useUser();
  const { handleNavigation } = usePush();
  const [checkoutData, setCheckoutData] = useState([]);
  const [checkoutTotalAmount, setCheckoutTotalAmount] = useState(0);
  const popup = new PaystackPop();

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

  //   const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>(
  //     MEMBERS_DETAILS_TABLE_FIELDS.reduce((acc, _, ) => {
  //       acc[_.id] = false; // Initialize all checkboxes to false
  //       return acc;
  //     }, {} as { [key: number]: boolean })
  //   );

  const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>({});

  const handleHeaderCheckboxChange = () => {
    // const allChecked = Object.values(isChecked).every(
    //   (value) => value === true
    // );
    // const newCheckedState = MEMBERS_DETAILS_TABLE_FIELDS.reduce(
    //   (acc, _, index) => {
    //     acc[index + 1] = !allChecked; // Toggle all checkboxes
    //     return acc;
    //   },
    //   {} as { [key: number]: boolean }
    // );
    // setIsChecked(newCheckedState);
    // console.log(Object.values(isChecked).some((value) => value === true))
  };

  const handleCheckboxChange = (id: number) => {
    const newCheckedState = {
      ...isChecked,
      [id]: !isChecked[id], // Toggle the clicked checkbox
    };
    setIsChecked(newCheckedState);
    console.log(isChecked[id]);
  };

  const headers = [
    <Box className="flex gap-1 items-center" key={0}>
      <input
        // checked={Object.values(isChecked).some((value) => value === true)} // Check if any are checked
        onChange={handleHeaderCheckboxChange} // Use onChange for header checkbox
        type="checkbox"
        className="sm:hidden"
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
              className="sm:hidden"
              id={String(item.id)}
              // checked={isChecked[item.id]}
              onChange={(e) => {
                console.log(e.target.value);
              }}
              type="checkbox"
            />
            <div className="flex gap-2 items-center">
              {!isEmployee && (
                <PFAvatarVisual
                  className="rounded-full border border-solid border-textColor"
                  size={30}
                  imageLink={item.checkout.user.avatarUrl || DP}
                />
              )}
              {isEmployee ? (
                <div>
                  <Typography className="text-sm !text-textColor">
                    {`${item?.pantryItem?.name || ""} (${item?.quantity})`}
                  </Typography>
                </div>
              ) : (
                <Typography className="text-sm !text-textColor">
                  {`${item.checkout.user.first_name} ${item.checkout.user.last_name}`}
                </Typography>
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
      const filteredData = formatTableData({ dataItems: data });
      await setCheckoutData(filteredData.slice(0, ITEMS_PER_PAGE));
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
      const { access_code, reference } = data.data;
      await popup.resumeTransaction(access_code);
      // const {data: verifyData} = await verifyOrderPayment({ reference });
      // console.log(verifyData);
      // successToast("Payments Successful!");
    } catch (error) {
      console.log(error);
    }
  };

    const navigateToPantrySettings = () => {
    handleNavigation(
      appendQueryParams(DashboardRoutes.settings, { tab: btoa("pantry") })
    );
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

  return {
    headers,
    employeeFormatData,
    employeeHeaders,
    initializeTransaction,
    checkoutData,
    setCheckoutData,
    checkoutTotalAmount,
    navigateToPantrySettings,
    logoutUser,
  };
};

export default useCheckOutPageUtils;

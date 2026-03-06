/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { CashViewer } from "@/components/CashViewer";
import { Box, ButtonBase, Typography } from "@mui/material";
import { ITEMS_PER_PAGE } from "@/constants";
import { PFDropdown } from "@/components/PFDropdown";
import { DropdownOptionProps } from "@/utils/interfaces";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import {
  fetchCheckout,
  initializeOrderPayment,
  removeFromCheckout,
} from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import DP from "@/assets/image/user-default.png";
import useUser from "@/utils/useUser";
import {
  appendQueryParams,
  removeUserSession,
  setDashboardTab,
} from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import { paymentMethodsEnum } from "@/components/PaymentMethodModal";
import { useDashboardData } from "@/utils/useDashboardData";
import { getNearestISODate } from "@/utils/helpers";
import { NAIRA } from "@/utils/constants";

const useCheckOutPageUtils = () => {
  const { successToast, errorToast } = useToast();
  const { isEmployee, user, resetUserReduxData } = useUser();
  const { handleNavigation } = usePush();
  const { reduxDashboardData, updateDashboardCheckout } = useDashboardData();

  const [checkoutData, setCheckoutData] = useState([]);
  const [allCheckoutData, setAllCheckoutData] = useState<any>([]);
  const [checkoutTotalAmount, setCheckoutTotalAmount] = useState(0);
  const [checkoutTotalAdminPayment, setCheckoutTotalAdminPayment] = useState(0);
  const [checkoutTotalPaidAmount, setCheckoutTotalPaidAmount] =
    useState<number>(0);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState<boolean>(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string>("");
  const [responseMessage, setResponseMessage] = useState<{
    status: "error" | "success";
    message: string;
  }>({ status: "error", message: "" });
  const [isToastModalOpen, setIsToastModalOpen] = useState(false);
  const [isLoadingPayment, setIsLoadingPayment] = useState(false);

  const [scheduledWindow, setScheduledWindow] = useState({
    date: "",
    deliveryWindow: "",
  });
  const itemsPage = screen.width < 640 ? 5 : ITEMS_PER_PAGE;

  const openToastModal = () => {
    setIsToastModalOpen(true);
  };

  const closeToastModal = () => {
    setIsToastModalOpen(false);
    setResponseMessage({ status: "error", message: "" });
  };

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
    const checkedCheckoutData = allCheckoutData.map((item: any) => ({
      ...item,
      checked: !allChecked,
    }));
    setAllCheckoutData(checkedCheckoutData);
    const filteredData = formatTableData({
      dataItems: checkedCheckoutData,
    });
    setCheckoutData(
      checkedCheckoutData?.length ? filteredData.slice(0, itemsPage) : []
    );
  };

  // Handle individual checkbox change
  const handleToggleItem = (id: number) => {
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

  const handleFetchCheckout = useCallback(async () => {
    try {
      const { data } = await fetchCheckout();
      updateDashboardCheckout(data);
      return data;
    } catch (error) {
      console.error(error);
    }
  }, []);

  const headers = [
    <Box className="flex gap-1 items-center" key={0}>
      {/* <input
        checked={allChecked}
        onChange={(e) => handleToggleAll()}
        type="checkbox"
        className={`${isEmployee && "sm:hidden"}`}
      /> */}
      <Typography className="text-xs font-medium">Name</Typography>
    </Box>,
    "Meals Selected(Qty)",
    "Amount paid",
    "Balance left",
    "",
  ];

  const formatTableData = ({ dataItems }: { dataItems: any }) => {
    return dataItems?.map((item: any) => {
      const sideAmount = item?.sides?.reduce((price: number, sideItem: any) => price + (+sideItem?.price || 0), 0)
      const managementAmount =
        (item?.pantryItem?.price *
          (item?.quantity * Number(item?.checkout?.management_percentage))) /
        100;
      const memberAmount =
        (item?.pantryItem?.price *
          (item?.quantity * Number(item?.checkout?.member_percentage))) /
        100;
      const balanceDue = Number(item?.checkout?.total_cost) - memberAmount;
      const options = dropdownOptions();
      return {
        0: (
          <div key={item.id} className="flex gap-2 items-center">
            {/* <input
                className={`sm:hidden ${
                  isEmployee && allChecked && "sm:block"
                }`}
                id={String(item.id)}
                checked={allChecked}
                onChange={() => {}}
                type="checkbox"
              /> */}
            <div className="flex gap-2 items-center">
              {isEmployee ? (
                <div>
                  <Typography className="text-xs !text-textColor">
                    <span className="block sm:truncate sm:w-[50px]">
                      {`${item?.pantryItem?.name || ""}`}
                    </span>
                    <span>({item?.quantity})</span>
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
              ) : (
                <>
                  <PFAvatarVisual
                    className="rounded-full border border-solid border-textColor sm:hidden"
                    size={30}
                    imageLink={item.checkout.user.avatarUrl || DP}
                  />
                  <Typography className="text-sm !text-textColor sm:truncate sm:w-[50px]">
                    {`${item?.checkout?.user?.first_name} ${item?.checkout?.user?.last_name}`}
                  </Typography>
                </>
              )}
            </div>
          </div>
        ),
        1: isEmployee ? (
          <CashViewer
            className="text-xs"
            amount={((item?.pantryItem?.price || 0) * item.quantity || 0) + sideAmount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ) : (
          <Box>
            <Typography className="text-xs !text-textColor">
              {`${item?.pantryItem?.name || ""} (${item.quantity})`}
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
        ),
        2: (
          <>
            {!isEmployee ? (
              <div className="flex flex-row gap-x-1 items-center">
                <CashViewer
                  className="text-xs"
                  amount={
                    isEmployee
                      ? managementAmount
                      : item?.checkout?.processed
                      ? item.checkout.total_amount_by_employee
                      : 0
                  }
                  valueClassName="!text-textColor"
                  symbolClassName="!text-textColor"
                />
                {Number(item.checkout.management_percentage) !== 100 && (
                  <Typography
                    className={`border border-solid text-xs px-[7px] py-[2px] font-medium rounded-full ${
                      item?.checkout.processed
                        ? "!border-success700"
                        : "border-warning700"
                    } ${
                      item?.checkout.processed
                        ? "text-success500"
                        : "text-warning700"
                    } ${
                      item?.checkout.processed
                        ? "!bg-success50"
                        : "bg-warning50"
                    }`}
                  >
                    {item?.checkout.processed ? "Paid" : "Unpaid"}
                  </Typography>
                )}
              </div>
            ) : (
              <CashViewer
                className="text-xs"
                amount={
                  isEmployee
                    ? managementAmount
                    : item?.checkout?.processed
                    ? item.checkout.total_amount_by_employee
                    : 0
                }
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
            )}
          </>
        ),
        3: (
          <CashViewer
            className="text-xs"
            amount={
              isEmployee
                ?( (item?.pantryItem?.price * item.quantity || 0) + sideAmount) -
                  managementAmount
                : Number(item.checkout.management_percentage) === 100
                ? (item?.pantryItem?.price * item.quantity) + sideAmount
                : item?.checkout?.processed
                ? item?.checkout?.total_amount_by_management
                : (Number(item?.pantryItem?.price * item.quantity) + sideAmount) -
                  Number(item?.checkout?.total_amount_by_employee)
            }
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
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

  const fetchBusinessCheckout = async () => {
    setIsCheckoutLoading(true);
    try {
      const data = reduxDashboardData?.checkout;
      const totalAmount = await data.reduce((total: any, item: any) => {
        const subTotal = item?.pantryItem?.price * item.quantity;
        return total + subTotal;
      }, 0);
      const totalAmount1 = data.map((item: any) => ({
        amount: !item?.checkout?.processed
          ? 0
          : item?.pantryItem?.price * item.quantity,
      }));
      const totalAmount2 = totalAmount1.reduce((total: any, item: any) => {
        return total + item.amount;
      }, 0);
      const totalAdminAmountToBePaid = data
        .map((item: any) => ({
          amount:
            item.checkout.management_percentage === 100
              ? 0
              : item.checkout.processed
              ? Number(item.checkout.total_amount_by_employee)
              : 0,
        }))
        .reduce((total: any, item: any) => {
          return total + item.amount;
        }, 0);
      setCheckoutTotalAmount(totalAmount);
      setCheckoutTotalPaidAmount(
        isEmployee ? totalAmount2 : totalAdminAmountToBePaid
      );
      setCheckoutTotalAdminPayment(
        (totalAmount * data[0].checkout.management_percentage) / 100
      );
      const checkedFormatData = data?.map((item: any) => ({
        ...item,
        checked: false,
      }));

      const filteredData = formatTableData({
        dataItems: checkedFormatData,
      });
      setAllCheckoutData(checkedFormatData);
      setCheckoutData(filteredData?.slice(0, itemsPage));
    } catch (error) {
      setCheckoutData([]);
      console.error(error);
    }
    setIsCheckoutLoading(false);
  };

  useEffect(() => {
    fetchBusinessCheckout();
  }, [reduxDashboardData?.checkout]);

  const delivery = reduxDashboardData?.checkout?.find(
    (item: any) => item.checkout?.delivery_fee
  );
  const totalDeliveryFee = isEmployee
    ? 0
    : +delivery?.checkout?.delivery_fee || 0;

  const allSides = reduxDashboardData?.checkout?.flatMap(
    (item: any) => item?.sides
  );

  // Calculate the total price
  const totalSidesPrice = allSides?.reduce((total: number, side: any) => {
    return total + parseFloat(side.price);
  }, 0);

  const initializeTransaction = async (paymentType: paymentMethodsEnum) => {
    setIsLoadingPayment(true);
    try {
      const { data, message } = await initializeOrderPayment({
        applyMealCredit: paymentType === paymentMethodsEnum.storeCredit,
        ...(scheduledWindow?.date
          ? { delivery_frequency: getNearestISODate(scheduledWindow?.date) }
          : {}),
        ...(scheduledWindow?.deliveryWindow
          ? { delivery_window: scheduledWindow?.deliveryWindow }
          : {}),
      });
      if (message === "Checkout completed") {
        setResponseMessage({
          status: "success",
          message: message,
        });
        openToastModal();
        return setIsLoadingPayment(false);
      }

      if (data?.payment_link) {
        setCheckoutUrl(data?.payment_link);
      } else {
        successToast("Order placed successfully");
        setDashboardTab("orders");
        handleNavigation(DashboardRoutes.menu);
      }
    } catch (error: any) {
      setResponseMessage({
        status: "error",
        message: error.message,
      });
      openToastModal();
    }
    setIsLoadingPayment(false);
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
      const reqData = {
        pantryItemId: item?.pantryItem?.id || 0,
        checkoutItemId: item?.id || 0,
      };
      await removeFromCheckout(reqData);
      successToast("Item removed from Cart");
      setTimeout(() => {
        handleFetchCheckout();
      }, 500);
    } catch (error: any) {
      console.error(error);
      errorToast(error.message);
    }
  };

  function onPaymentSuccessful() {
    setCheckoutUrl("");
    setDashboardTab("orders");
    handleNavigation(DashboardRoutes.orders);
    successToast("Order placed successfully");
    handleFetchCheckout();
  }

  function onScheduleDelivery(event: { date: string; deliveryWindow: string }) {
    setScheduledWindow(event);
  }

  return {
    headers,
    employeeHeaders,
    checkoutUrl,
    initializeTransaction,
    checkoutData,
    setCheckoutData,
    checkoutTotalAmount:
      checkoutTotalAmount + totalSidesPrice,
    logoutUser,
    navigateToSettings,
    itemsPage,
    allCheckoutData,
    isLoadingPayment,
    formatTableData,
    isCheckoutLoading,
    isToastModalOpen,
    openToastModal,
    closeToastModal,
    setCheckoutUrl,
    onPaymentSuccessful,
    responseMessage,
    checkoutTotalAdminPayment,
    checkoutTotalPaidAmount,
    scheduledWindow,
    totalDeliveryFee,
    onScheduleDelivery,
    handleRemoveFromCheckout,
  };
};

export default useCheckOutPageUtils;

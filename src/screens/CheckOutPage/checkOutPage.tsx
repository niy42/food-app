/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { PFTable } from "@/components/PFTable";
import { TIME_PERIODS } from "@/constants";
import useCheckOutPageUtils from "./checkOutPageUtils";
import PaymentCard from "./components/PaymentCard";
import useUser from "@/utils/useUser";
import { CashViewer } from "@/components/CashViewer";
import { PFButton } from "@/components/PFButton";
import EmptyState from "@/assets/svg/orders-empty.svg";
import Image from "next/image";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import Settings from "@/assets/svg/settings.svg";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import AddIcon from "@mui/icons-material/Add";
import { PFDropdown } from "@/components/PFDropdown";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import { PFModal } from "@/components/PFModal";
import CancelIcon from "@/assets/svg/cancel-light.svg";
import PaymentMethodModal, {
  paymentMethodsEnum,
} from "@/components/PaymentMethodModal/paymentMethodModal";
// import Filter from "@/assets/svg/filter-empty.svg";
import PaystackCheckout from "@/components/PaystackCheckout/paystackCheckout";
import AllCheckoutDataToggle from "./components/allCheckoutDataToggle";

const CheckOutPage = () => {
  const {
    headers,
    employeeHeaders,
    initializeTransaction,
    checkoutData,
    setCheckoutData,
    checkoutTotalAmount,
    logoutUser,
    navigateToSettings,
    itemsPage,
    allCheckoutData,
    formatTableData,
    isCheckoutLoading,
    isToastModalOpen,
    isLoadingPayment,
    checkoutUrl,
    closeToastModal,
    setCheckoutUrl,
    onPaymentSuccessful,
    onScheduleDelivery,
    responseMessage,
    checkoutTotalAdminPayment,
    checkoutTotalPaidAmount,
    scheduledWindow,
    totalDeliveryFee,
  } = useCheckOutPageUtils();

  const [isOpenPayment, setIsOpenPayment] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const day = today.getDate();
    const month = today.toLocaleDateString("en-US", { month: "short" });
    const year = today.getFullYear();
    const weekday = today.toLocaleDateString("en-US", { weekday: "short" });
    const suffix = (day: number) => {
      if (day > 3 && day < 21) return "th";
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };
    const formattedDate = `${weekday}, ${day}${suffix(day)} ${month}, ${year}`;
    setCurrentDate(formattedDate);
  }, []);

  const onPageChange = (data: { page: number; rowsPerPage: number }) => {
    const { page, rowsPerPage } = data;
    const startIndex = (page - 1) * rowsPerPage;
    const pageData = formatTableData({ dataItems: allCheckoutData }).slice(
      startIndex,
      startIndex + rowsPerPage
    );
    setCheckoutData(pageData);
  };

  const { business, isAdmin } = useUser();

  const dayOrder = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const checkoutBalanceDue = checkoutTotalAmount - checkoutTotalAdminPayment;

  const getClosestAvailableDay = (today: any, schedule: any) => {
    const todayIndex = dayOrder?.indexOf(today);
    const activeDays = Object.keys(schedule || {}).filter(
      (day) => Array.isArray(schedule?.[day]) && schedule?.[day]?.length > 0
    );

    if (activeDays.includes(today)) return today;

    // Sort available days by how far in the future they are
    const sorted = activeDays.sort((a, b) => {
      const diffA = (dayOrder.indexOf(a) - todayIndex + 7) % 7;
      const diffB = (dayOrder.indexOf(b) - todayIndex + 7) % 7;
      return diffA - diffB;
    });

    return sorted[0] || null;
  };

  const today = useMemo(
    () =>
      new Date().toLocaleString("en-US", { weekday: "short" }).toUpperCase(),
    []
  );
  useEffect(() => {
    const schedule = business?.delivery_schedule || ({} as any);
    const validDay = getClosestAvailableDay(today, schedule);
    const deliveryWindow = schedule?.[validDay]?.[0] || "";

    if (validDay) {
      onScheduleDelivery({ date: validDay, deliveryWindow });
    }
  }, [today, business]);

  const periodData = TIME_PERIODS.filter((item) =>
    business?.delivery_window?.includes(item.value)
  ).map((item) => item?.name);

  const tableEmptyState = (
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

  const onSelect = (value: any) => {
    if (value === "logout") {
      logoutUser();
    }
  };

  return (
    <>
      {isAdmin ? (
        <div>
          <Typography className="sm:hidden mb-4 text-lg !font-cormorant font-bold">
            Order checkout
          </Typography>
          <div
            className={`flex flex-row gap-x-6 sm:flex-col sm:gap-y-[-4px] sm:overflow-y-auto hide-scrollbar ${
              checkoutTotalAmount || checkoutTotalPaidAmount
                ? "sm:min-h-[900px]"
                : "sm:h-full"
            } w-full`}
          >
            {/* Desktop section*/}
            <Box className="basis-[75%] sm:hidden">
              <div className=" h-[70vh]">
                <PFTable
                  className="h-[calc(100vh-250px)] sm:h-full overflow-y-auto"
                  tableData={checkoutData}
                  headers={headers}
                  emptyState={tableEmptyState}
                  isCondense
                  isCollapse
                  isCellCustomized
                  headerRowClassName="!h-6"
                  headerCellClassName="py-[6px] text-start px-4 text-xs"
                  bodyCellClassName="text-start border-b border-solid border-badgeBg !py-2 !px-4 text-xs"
                  hasMore={allCheckoutData?.length > itemsPage}
                  initRowsPagePage={itemsPage}
                  onPageChange={onPageChange}
                  totalItems={allCheckoutData?.length}
                  customCellClassName="text-end"
                  isLoading={isCheckoutLoading}
                />
              </div>
            </Box>
            {/* Mobile section*/}
            <Box className="hidden sm:block overflow-y-auto hide-scrollbar">
              <Box className="flex flex-col gap-y-3">
                <div className="mb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <Typography className=" sm:flex sm:!ml-2 text-lg !font-cormorant font-bold">
                        Order checkout
                      </Typography>
                    </div>

                    <div className="hidden sm:flex flex-row items-center justify-between">
                      <div className="flex flex-row gap-x-2">
                        <Settings
                          className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                          onClick={navigateToSettings}
                        />
                        <PFDropdown
                          triggerComponent={
                            business?.logoUrl ? (
                              <div className="h-10 w-10 rounded-full border border-gray-100 border-solid">
                                {" "}
                                <Image
                                  src={business?.logoUrl || ""}
                                  className="h-full w-full rounded-full block object-cover"
                                  height={35}
                                  width={35}
                                  alt="business-logo"
                                />
                              </div>
                            ) : (
                              <BizLogo className="h-10 w-10" />
                            )
                          }
                          options={Users_Logout_Options()}
                          itemClassName="!p-1 !py-2"
                          dialogBodyClassName="!p-2 !overflow-y-hidden"
                          onSelect={onSelect}
                        />
                      </div>
                    </div>
                  </div>
                  <Typography className="sm:!ml-2 sm:-mt-2 sm:block font-medium text-xs text-textColorGray500">
                    Manage meal order checkouts
                  </Typography>
                </div>
                {/* <Box className="hidden sm:flex flex-row gap-x-3 items-center sm:w-full">
                  <PFTextField
                    isSearch
                    className="rounded-full"
                    placeholder="Search an order"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "80px !important",
                      },
                    }}
                  />{" "}
                  <PFIconButton
                    shape={ButtonShapes.rounded}
                    className="bg-pfOrange"
                  >
                    <Filter className="text-textColor text-sm" />
                  </PFIconButton>
                </Box> */}
              </Box>
              <Box className="mt-2 sm:overflow-y-auto sm:h-[calc(100vh-250px)] xs:max-h-screen hide-scrollbar">
                <AllCheckoutDataToggle allCheckoutData={allCheckoutData} />
                <Box className="xs:overflow-hidden">
                  <div className="h-full overflow-hidden sm:pb-3 xs:pb-12">
                    <PaymentCard
                      handlePay={() => {
                        setIsOpenPayment(true);
                      }}
                      onScheduleDelivery={onScheduleDelivery}
                      totalDeliveryFee={totalDeliveryFee}
                      scheduledWindow={scheduledWindow}
                      isLoadingPayment={isLoadingPayment}
                      totalAmount={checkoutTotalAmount}
                      checkoutTotalPaidAmount={checkoutTotalPaidAmount}
                      isDisablePayment={!checkoutData?.length}
                    />
                  </div>
                </Box>
              </Box>
            </Box>
            <Box className="basis-[25%] h-[70vh] sm:hidden block sm:basis-full">
              <div className="h-full">
                <PaymentCard
                  handlePay={() => {
                    setIsOpenPayment(true);
                  }}
                  totalDeliveryFee={totalDeliveryFee}
                  onScheduleDelivery={onScheduleDelivery}
                  scheduledWindow={scheduledWindow}
                  isLoadingPayment={isLoadingPayment}
                  totalAmount={checkoutTotalAmount}
                  checkoutTotalPaidAmount={checkoutTotalPaidAmount}
                  isDisablePayment={!checkoutData?.length}
                />
              </div>
            </Box>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col gap-y-5">
            <div className="hidden sm:flex flex-row items-center justify-between">
              {/*<PFLogo className="h-11 w-[30vw]" />*/}
              <div className="flex flex-row gap-x-2">
                <Settings
                  className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                  onClick={navigateToSettings}
                />
                <PFDropdown
                  triggerComponent={
                    business?.logoUrl ? (
                      <Image
                        src={business?.logoUrl || ""}
                        className="h-10 w-10 rounded-full"
                        height={44}
                        width={44}
                        alt="business-logo"
                      />
                    ) : (
                      <BizLogo className="h-10 w-10" />
                    )
                  }
                  options={Users_Logout_Options()}
                  itemClassName="!p-1 !py-2"
                  onSelect={onSelect}
                />
              </div>
            </div>
            <div className="hidden sm:flex flex-row gap-x-3 items-center">
              <PFTextField
                isSearch
                className="rounded-full"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "80px !important",
                  },
                }}
              />
              <PFIconButton shape={ButtonShapes.rounded}>
                <AddIcon />
              </PFIconButton>
            </div>
          </div>
          <Typography className="text-xs p-2 bg-yellowInfo rounded-lg my-3">
            Complete order to enable your business admin checkout
          </Typography>
          <div className="flex flex-row gap-x-6 sm:flex-col sm:gap-y-3 sm:h-[calc(100vh-250px)]">
            <Box className="basis-[75%] sm:basis-[50%] h-[calc(100vh-230px)] sm:h-[250px]">
              <PFTable
                className="!font-jost h-[calc(100vh-250px)] sm:h-[250px] overflow-y-auto"
                tableData={checkoutData}
                headers={employeeHeaders}
                isCondense
                isCollapse
                isCellCustomized
                headerRowClassName="!h-6"
                emptyState={tableEmptyState}
                headerCellClassName="py-[6px] text-start px-4 text-xs"
                bodyCellClassName="text-start border-b border-solid border-badgeBg !font-jost !py-2 !px-4 text-xs"
                hasMore={checkoutData?.length > itemsPage}
                initRowsPagePage={itemsPage}
                onPageChange={onPageChange}
                totalItems={checkoutData?.length}
                customCellClassName="text-end"
                // bodyRowClassName="sm:h-[180px]"
              />
            </Box>
            <Box className="basis-[25%] sm:basis-[50%] flex flex-col gap-y-3 h-[calc(100vh-230px)] sm:h-[200px] overflow-y-auto">
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Order date
                  </Typography>
                  <Typography className="font-medium text-xs">
                    {currentDate || "--"}
                  </Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery days
                  </Typography>
                  <Typography className="font-medium text-xs sm:mt-1">
                    {(business?.delivery_frequency || [])
                      .map(
                        (item) =>
                          `${item.charAt(0).toUpperCase() + item.slice(1)}`
                      )
                      .join(", ")}
                  </Typography>
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Delivery window
                  </Typography>
                  {periodData.map((item, index) => (
                    <div key={index} className="sm:mt-1">
                      <p className="text-sm text-textColor font-medium">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-y-2 rounded-lg bg-white p-3">
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Total amount
                  </Typography>
                  <CashViewer
                    amount={checkoutTotalAmount}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Management&apos;s payment
                  </Typography>
                  <CashViewer
                    amount={checkoutTotalAdminPayment}
                    valueClassName="font-medium text-xs text-textColor"
                    symbolClassName="font-medium text-xs text-textColor"
                  />
                </div>
                <div>
                  <Typography className="text-xs text-textColorGray500">
                    Balance due
                  </Typography>
                  <CashViewer
                    amount={checkoutBalanceDue}
                    valueClassName="font-medium text-textColor"
                    symbolClassName="font-medium text-textColor"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-white p-3">
                <PFButton
                  className="w-full"
                  loading={isLoadingPayment}
                  disabled={!checkoutData?.length}
                  onClick={() => {
                    if (isAdmin) {
                      setIsOpenPayment(true);
                    } else {
                      initializeTransaction(paymentMethodsEnum.card);
                    }
                  }}
                >
                  {checkoutBalanceDue !== 0 ? "Pay now" : "Complete"}
                </PFButton>
              </div>
            </Box>
          </div>
        </div>
      )}
      <PFModal
        isOpen={isToastModalOpen}
        onClose={closeToastModal}
        className="rounded-lg max-w-[480px]"
      >
        <div className="flex flex-col gap-y-6">
          <div>
            <div className="flex flex-row items-center justify-between flex-nowrap">
              <Typography className="w-[90%] font-bold !font-cormorant">
                Checkout{" "}
                {responseMessage.status === "success" ? "Success" : "Error"}
              </Typography>
              <CancelIcon
                className="cursor-pointer"
                onClick={closeToastModal}
              />
            </div>
            <Typography className="w-[90%] text-xs text-textColorGray500">
              {responseMessage.message}
            </Typography>
          </div>
          <div className="flex flex-row gap-x-3">
            <button
              className="flex-1 py-[6px] px-3 border border-solid border-otpBorder text-xs font-semibold rounded-2xl"
              onClick={closeToastModal}
            >
              Cancel
            </button>
          </div>
        </div>
      </PFModal>
      <PaystackCheckout
        url={checkoutUrl}
        onCancel={() => {
          setCheckoutUrl("");
        }}
        onSuccess={onPaymentSuccessful}
      />
      <PaymentMethodModal
        orderId={""}
        isVisible={isOpenPayment}
        amount={
          isAdmin
            ? checkoutTotalAmount - checkoutTotalPaidAmount
            : checkoutTotalAmount - checkoutTotalAdminPayment
        }
        onsubmit={(value) => {
          initializeTransaction(value as any);
          setIsOpenPayment(false);
        }}
        onClose={() => setIsOpenPayment(false)}
      />
    </>
  );
};

export default CheckOutPage;

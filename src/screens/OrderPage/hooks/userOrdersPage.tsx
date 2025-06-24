/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, {
  useEffect,
  useState,
  Dispatch,
  useCallback,
  useMemo,
} from "react";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { CashViewer } from "@/components/CashViewer";
import { PFDropdown } from "@/components/PFDropdown";
import OrderIcon from "@/assets/svg/order.svg";
import CancelIcon from "@/assets/svg/shopping-cart-grey.svg";
import ChevronRight from "@/assets/svg/rightCircleIcon.svg";
import { Typography } from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { getDialogRenderPosition } from "@/utils/getDalogRenderPosition";
import { DropdownOptionProps } from "@/utils/interfaces";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { getBusinessOrders } from "@/service/order.service";
import { capitalizeFirstLetter, formatDateWithString } from "@/utils/helpers";
import { orderStatusColors } from "@/utils/constants";
import useFetchData from "./useFetchData";
import { teamGroups } from "../orderPage.constant";
import { PFButton } from "@/components/PFButton";
import CloseIcon from "@/assets/svg/x-cancel.svg";
import dayjs from "dayjs";
import { ITEMS_PER_PAGE } from "@/constants";

const useOrdersPage = ({
  setUserTabOrder,
}: {
  setUserTabOrder?: Dispatch<any>;
}) => {
  const { handleNavigation } = usePush();
  const { isAdmin } = useUser();
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isTeamFilterOpen, setIsTeamFilterOpen] = useState(false);
  const [isGroupFilterOpen, setIsGroupFilterOpen] = useState(false);
  const [isCancelOrderOpen, setIsCancelOrderOpen] = useState(false);
  const { teamMembers } = useFetchData();
  const [activeTab, setActiveTab] = useState("ALL");
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [count, setCount] = useState<number>(0);
  const [meta, setMeta] = useState({completedOrdersCount: 0,
    ongoingOrdersCount: 0 })

  const [allOrders, setAllOrders] = useState([]);
  const [anchorPosition, setAnchorPosition] = useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({});

  const tabValue = [
    {
      name: "Ongoing/Incoming",
      value: "ONGOING",
      count: meta?.ongoingOrdersCount || 0,
    },
    {
      name: "Completed",
      value: "COMPLETED",
      count: meta?.completedOrdersCount || 0,
    },
    {
      name: "All orders",
      value: "ALL",
      count,
    },
  ];

  const [preselectedFilters, setPreselectedFilters] = useState({
    date: { startDate: null, endDate: null },
    teamMember: null,
    group: null,
  });

  const [activeFilters, setActiveFilters] = useState({
    date: { startDate: null, endDate: null },
    teamMember: null,
    group: null,
  });

  const onDateClose = () => {
    setIsDateOpen(false);
  };

  const onCloseCancelOrder = () => {
    setIsCancelOrderOpen(false);
  };

  const onOpenCancelOrder = () => {
    setIsCancelOrderOpen(true);
  };

  const openDateModal = (event: any) => {
    setAnchorPosition(
      getDialogRenderPosition({
        event,
        // alignDialog,
        dialogHeight: 404,
        dialogWidth: 348,
        // offset,
      })
    );
    setIsDateOpen(true);
  };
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

  const filterDropdownOptions = [
    {
      name: "Date",
      value: "Date",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          onClick={openDateModal}
        >
          Date
        </button>
      ),
      endIcon:
        preselectedFilters?.date?.startDate ||
        preselectedFilters?.date?.endDate ? (
          <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
            <Typography className="flex gap-3 text-xs">
              {preselectedFilters?.date?.startDate && (
                <span>
                  {dayjs(preselectedFilters?.date?.startDate).format("MMM D")}
                </span>
              )}
              {preselectedFilters?.date?.endDate && (
                <span>
                  - {dayjs(preselectedFilters?.date?.endDate).format("MMM D")}
                </span>
              )}
            </Typography>
            <CloseIcon
              onClick={() =>
                setPreselectedFilters((prev) => ({
                  ...prev,
                  date: { startDate: null, endDate: null },
                }))
              }
            />
          </div>
        ) : (
          <ChevronRight />
        ),
    },
    {
      name: "Team",
      value: "Team",
      component: (
        <PFDropdown
          alignDialog={{ vertical: "top", horizontal: "center" }}
          value={preselectedFilters?.teamMember}
          offset={{ vertical: -195, horizontal: 118 }}
          title="Select team member"
          itemTextClassName="!text-xs !font-medium"
          dialogClassName="!right-[200px] !top-[50px]"
          hasCheck
          hasSearch
          isMultipleSelect
          showSelectedOnActionDialog
          keepOpen
          triggerComponent={
            <button className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2">
              Team
            </button>
          }
          itemClassName="!px-2.5 !py-1.5 bg-[#F2F4F7]"
          dialogWidth={300}
          maxHeight={400}
          options={teamMembers?.map((item: any) => ({
            ...item,
            value: { name: item?.email, item },
            name: item?.email,
          }))}
          dialogActionClick={(e) => {
            setPreselectedFilters({ ...preselectedFilters, teamMember: e });
          }}
          dialogActionContent={
            <PFButton className="w-full rounded-md">Confirm</PFButton>
          }
        />
      ),
      endIcon: preselectedFilters?.teamMember ? (
        <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
          <Typography className="text-xs">
            {(preselectedFilters?.teamMember as any)?.[0]?.name || ""}
          </Typography>
          <CloseIcon
            onClick={() =>
              setPreselectedFilters({ ...preselectedFilters, teamMember: null })
            }
          />
        </div>
      ) : (
        <ChevronRight />
      ),
    },
    {
      name: "Group",
      value: "Group",
      component: (
        <PFDropdown
          alignDialog={{ vertical: "top", horizontal: "center" }}
          value={preselectedFilters?.group}
          title="Select group"
          offset={{ vertical: -195, horizontal: 118 }}
          itemTextClassName="!text-xs !font-medium"
          dialogClassName="!right-[200px] !top-[50px]"
          isMultipleSelect
          hasCheck
          showSelectedOnActionDialog
          triggerComponent={
            <button className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2">
              Group
            </button>
          }
          itemClassName="!px-2.5 !py-1.5 bg-[#F2F4F7]"
          dialogWidth={300}
          maxHeight={400}
          keepOpen
          options={teamGroups?.map((item) => ({ ...item, value: item }))}
          dialogActionClick={(e) => {
            setPreselectedFilters({ ...preselectedFilters, group: e });
          }}
          dialogActionContent={
            <PFButton className="w-full rounded-md">Confirm</PFButton>
          }
        />
      ),
      endIcon: preselectedFilters?.group ? (
        <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
          <Typography className="text-xs">
            {(preselectedFilters?.group as any)?.[0]?.name || ""}
          </Typography>
          <CloseIcon
            onClick={() =>
              setPreselectedFilters({ ...preselectedFilters, group: null })
            }
          />
        </div>
      ) : (
        <ChevronRight />
      ),
    },
  ];

  const triggerComponent = useMemo(
    () => (
      <button className="h-5 w-5 flex items-center justify-center">...</button>
    ),
    []
  );

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = useMemo(
    () => ({
      vertical: "bottom",
      horizontal: "right",
    }),
    []
  );

  const offset: {
    vertical?: number;
    horizontal?: number;
  } = useMemo(
    () => ({
      horizontal: 100,
    }),
    []
  );

  const triggerFilterComponent = (
    <button className="bg-white sm:hidden text-xs flex flex-row gap-x-[6px] items-center justify-center rounded-full py-[5px] px-3">
      <FilterAltOutlinedIcon className="text-xs" />
      Filter by
    </button>
  );

  const headers = [
    "Order No.",
    "Delivery date",
    "Delivery window",
    "Meals ordered",
    "Amount",
    "Status",
    "Ordered by",
    "",
  ];

  const employeeHeaders = [
    "Delivery date",
    "Meal ordered (Qty)",
    "Delivery window",
    "Amount",
    "Status",
    "",
  ];

  const formatTableData = (orders: any[]) =>
    orders?.map((item: any) => {
      const options = dropdownOptions(Number(item.id), item.status);
      return {
        0: (
          <Typography className="text-xs !text-textColorGray900 py-3">
            #{item?.order_no}
          </Typography>
        ),
        1: (
          <Typography className="text-xs !text-textColorGray900 py-3">
            {item?.date}
          </Typography>
        ),
        2: (
          <Typography className="text-xs !text-textColor py-3">
            {item?.checkouts?.[0]?.delivery_window?.[0] || "--"}
          </Typography>
        ),
        3: (
          <Typography className="text-xs !text-textColor py-3">
            {item.total_meals}
          </Typography>
        ),
        4: (
          <CashViewer
            className="text-xs"
            amount={item.amount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        5: (
          <div className="flex">
            <PFBadge
              className={`${
                orderStatusColors(item.status)?.badge
              } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
            >
              <span
                className={`${
                  orderStatusColors(item.status)?.dot
                } h-[6px] w-[6px] rounded-full`}
              />
              {capitalizeFirstLetter(item.status)}
            </PFBadge>
          </div>
        ),
        6: (
          <div className="flex flex-row gap-x-2 items-center justify-center py-3">
            <div className="flex flex-row">
              {item?.checkouts?.slice(0, 3).map((checkout: any, i: number) => (
                <PFAvatarVisual
                  key={i}
                  identityString={checkout?.user?.id}
                  imageLink={checkout?.user?.avatarUrl}
                  className="w-5 min-w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
                />
              ))}
            </div>
            {item?.checkouts?.length - 3 > 3 && (
              <Typography className="text-xs">
                +{item?.checkouts?.length - 3} others
              </Typography>
            )}
          </div>
        ),
        7: (
          <div className="!h-5 !w-5py-3">
            <PFDropdown
              options={options as DropdownOptionProps<string>}
              triggerComponent={triggerComponent}
              itemClassName="!px-0 !py-0"
              itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
              alignDialog={alignDialog}
              offset={offset}
            />
          </div>
        ),
      };
    });

  const employeeFormatTableData = useCallback(
    (employeeOrderData: any[]) => {
      return employeeOrderData?.map((item: any) => {
        const options = dropdownOptions(item.id, item?.status);
        return {
          0: (
            <Typography className="text-xs !text-textColor py-3">
              {item?.order_no}
            </Typography>
          ),
          1: (
            <Typography className="text-xs !text-textColor py-3">
              {item?.date}
            </Typography>
          ),

          2: (
            <Typography className="text-xs !text-textColor py-3 flex ">
              {item?.checkouts?.[0]?.delivery_window?.[0] || "--"}
            </Typography>
          ),
          3: <div className="">{item?.total_meals}</div>,
          4: (
            <CashViewer
              className="text-xs"
              amount={item.amount}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          ),
          5: (
            <div className="flex">
              <PFBadge
                className={`${
                  orderStatusColors(item?.status)?.badge
                } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
              >
                <span
                  className={`${
                    orderStatusColors(item?.status)?.dot
                  } h-[6px] w-[6px] rounded-full`}
                />
                {capitalizeFirstLetter(item?.status || "")}
              </PFBadge>
            </div>
          ),
          6: (
            <div className="">

              <div className="flex flex-row gap-x-2 items-center justify-center py-3">
                <div className="flex flex-row">
                  {item?.checkouts
                    ?.slice(0, 3)
                    .map((checkout: any, i: number) => (
                      <PFAvatarVisual
                        key={i}
                        identityString={checkout?.user?.id}
                        imageLink={checkout?.user?.avatarUrl}
                        className="w-5 min-w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
                      />
                    ))}
                </div>
                {item?.checkouts?.length - 3 > 3 && (
                  <Typography className="text-xs">
                    +{item?.checkouts?.length - 3} others
                  </Typography>
                )}
              </div>

            </div>
          ),
          7: (
            <div className="!h-5 !w-5 py-3">
              <PFDropdown
                options={options as DropdownOptionProps<string>}
                triggerComponent={triggerComponent}
                itemClassName="!px-0 !py-0"
                itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
                alignDialog={alignDialog}
                offset={offset}
              />
            </div>
          ),
        };
      });
    },
    [alignDialog, dropdownOptions, offset, triggerComponent]
  );

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
  };

  const handleFetchOrders = useCallback(
    async (page: number = 1) => {
      setIsLoading(true);
      setCurrentPage(page  as number)
      try {
        const { data } = await getBusinessOrders({
          status: activeTab === "ALL" ? "" : activeTab,
          page: page || currentPage || 1,
          limit: ITEMS_PER_PAGE,
          ...(activeFilters?.date?.startDate
            ? { startDate: activeFilters?.date?.startDate }
            : {}),
          ...(activeFilters?.date?.endDate
            ? { endDate: activeFilters?.date?.endDate }
            : {}),
          ...(activeFilters?.teamMember?.[0]
            ? { employeeId: (activeFilters as any)?.teamMember?.[0]?.item?.id }
            : {}),
        });

        const ordersData = data?.result?.map((item: any) => ({
          id: item.order_no,
          date: formatDateWithString(item?.createdAt),
          time: "--",
          amount: item?.checkouts?.reduce(
            (sum: number, eachItem: any) => sum + +eachItem?.total_cost,
            0.0
          ),
          status: item?.status,
          meal: item.checkoutItems?.map(
            (orderItem: any) =>
              `${orderItem?.pantryItem?.name} (${orderItem.quantity})`
          ),
          ...item,
        }));
        setCount(data?.pagination?.total);
        setAllOrders(ordersData);
        setMeta(data?.meta)
        // setUserTabOrder?.(data?.pagination?.total);
      } catch (error) {}
      setIsLoading(false);
    },
    [activeTab, activeFilters]
  );

  useEffect(() => {
    handleFetchOrders();
  }, [activeTab, activeFilters]);

  const onClickFilter = (event: any) => {
    setActiveTab(event?.value);
  };

  return {
    headers: isAdmin ? headers : employeeHeaders,
    triggerComponent,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    isTeamFilterOpen,
    activeTab,
    setIsTeamFilterOpen,
    onDateClose,
    openDateModal,
    anchorPosition,
    onCloseCancelOrder,
    onOpenCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
    onClickFilter,
    tabValue,
    isGroupFilterOpen,
    preselectedFilters,
    allOrders,
    isAdmin,
    isLoading,
    count,
    meta,
    currentPage,
    setActiveFilters,
    setPreselectedFilters,
    setIsGroupFilterOpen,
    formatTableData,
    employeeFormatTableData,
    handleFetchOrders,
  };
};

export default useOrdersPage;

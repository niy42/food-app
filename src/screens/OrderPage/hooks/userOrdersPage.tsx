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
import { formatDateWithString } from "@/utils/helpers";
import { orderStatusColors } from "@/utils/constants";
import useFetchData from "./useFetchData";
import { teamGroups } from "../orderPage.constant";
import { PFButton } from "@/components/PFButton";
import CloseIcon from "@/assets/svg/x-cancel.svg";
import dayjs from "dayjs";

const useOrdersPage = ({
  setUserTabOrder,
}: {
  setUserTabOrder: Dispatch<any>;
}) => {
  const { handleNavigation } = usePush();
  const { isAdmin } = useUser();
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isTeamFilterOpen, setIsTeamFilterOpen] = useState(false);
  const [isGroupFilterOpen, setIsGroupFilterOpen] = useState(false);
  const [isCancelOrderOpen, setIsCancelOrderOpen] = useState(false);
  const { teamMembers } = useFetchData();

  const [allOrders, setAllOrders] = useState(null);
  const [anchorPosition, setAnchorPosition] = useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({});

  const filterBy = [
    {
      name: "Ongoing/Incoming",
      value: 0,
      isFilter: false,
      id: 1,
    },
    {
      name: "Completed",
      value: 0,
      isFilter: false,
      id: 2,
    },
    {
      name: "All orders",
      value: 0,
      isFilter: true,
      id: 3,
    },
  ];

  const [tabValue, setTabValue] = useState(filterBy);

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
        activeFilters?.date?.startDate || activeFilters?.date?.endDate ? (
          <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
            <Typography className="flex gap-3 text-xs">
              {activeFilters?.date?.startDate && (
                <span>
                  {dayjs(activeFilters?.date?.startDate).format("MMM D")}
                </span>
              )}
              {activeFilters?.date?.endDate && (
                <span>
                  - {dayjs(activeFilters?.date?.endDate).format("MMM D")}
                </span>
              )}
            </Typography>
            <CloseIcon
              onClick={() =>
                setActiveFilters((prev) => ({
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
          value={activeFilters?.teamMember}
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
            setActiveFilters({ ...activeFilters, teamMember: e });
          }}
          dialogActionContent={
            <PFButton className="w-full rounded-md">Confirm</PFButton>
          }
        />
      ),
      endIcon: activeFilters?.teamMember ? (
        <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
          <Typography className="text-xs">
            {(activeFilters?.teamMember as any)?.[0]?.name || ""}
          </Typography>
          <CloseIcon
            onClick={() =>
              setActiveFilters({ ...activeFilters, teamMember: null })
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
          value={activeFilters?.group}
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
            setActiveFilters({ ...activeFilters, group: e });
          }}
          dialogActionContent={
            <PFButton className="w-full rounded-md">Confirm</PFButton>
          }
        />
      ),
      endIcon: activeFilters?.group ? (
        <div className="flex gap-1 bg-white items-center py-1 px-3 !rounded-[20px]">
          <Typography className="text-xs">
            {(activeFilters?.group as any)?.[0]?.name || ""}
          </Typography>
          <CloseIcon
            onClick={() => setActiveFilters({ ...activeFilters, group: null })}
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
  const setAll = () => {
    setStateTableData([]);
  };

  const onClickFilter = (id: number) => {
    setTabValue(
      tabValue.map((item) => ({
        ...item,
        isFilter: item.id === id,
      }))
    );
    if (id === 2) {
      setCompleted?.();
    } else if (id === 1) {
      setOngoing?.();
    } else {
      setAll?.();
    }
  };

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

  const formatTableData = (status?: "ongoing" | "completed") =>
    [].map((item: any) => {
      const dataStatus = status ? status : item.status;
      const options = dropdownOptions(Number(item.id), dataStatus);
      return {
        0: (
          <Typography className="text-xs !text-textColorGray900 py-3">
            #{item.id}
          </Typography>
        ),
        1: (
          <Typography className="text-xs !text-textColorGray900 py-3">
            {item.date}
          </Typography>
        ),
        2: (
          <Typography className="text-xs !text-textColor py-3">
            {item.time}
          </Typography>
        ),
        3: (
          <Typography className="text-xs !text-textColor py-3">
            {item.number}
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
                orderStatusColors(dataStatus)?.badge
              } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
            >
              <span
                className={`${
                  orderStatusColors(dataStatus)?.dot
                } h-[6px] w-[6px] rounded-full`}
              />
              {dataStatus === "ongoing" ? "Ongoing" : "Completed"}
            </PFBadge>
          </div>
        ),
        6: (
          <div className="flex flex-row gap-x-2 items-center justify-center py-3">
            <div className="flex flex-row">
              {[...Array(3)].map((_, i) => (
                <PFAvatarVisual
                  key={i}
                  imageLink={TableAvatar}
                  className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
                />
              ))}
            </div>
            <Typography className="text-xs">
              +{item.people - 1} others
            </Typography>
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
    (employeeOrderData: any, status?: "ongoing" | "completed") => {
      let employeeOrderDataValue;
      if (status) {
        employeeOrderDataValue = employeeOrderData.filter(
          (item: any) => item.status === status
        );
      } else {
        employeeOrderDataValue = employeeOrderData;
      }
      return employeeOrderDataValue.map((item: any) => {
        const dataStatus = status ? status : item.status;
        const options = dropdownOptions(item.id, dataStatus);
        return {
          0: (
            <Typography className="text-xs !text-textColor py-3">
              {item.date}
            </Typography>
          ),
          1: (
            <div className="flex flex-col gap-y-1 py-3">
              {item.meal.map((itemMeal: any, index: number) => (
                <Typography className="text-xs !text-textColor" key={index}>
                  {itemMeal}
                </Typography>
              ))}
            </div>
          ),
          2: (
            <Typography className="text-xs !text-textColor py-3">
              {item.time}
            </Typography>
          ),
          3: (
            <CashViewer
              className="text-xs"
              amount={item.amount}
              valueClassName="!text-textColor"
              symbolClassName="!text-textColor"
            />
          ),
          4: (
            <div className="flex">
              <PFBadge
                className={`${
                  orderStatusColors(dataStatus)?.badge
                } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
              >
                <span
                  className={`${
                    orderStatusColors(dataStatus)?.dot
                  } h-[6px] w-[6px] rounded-full`}
                />
                {dataStatus === "ongoing" ? "Ongoing" : "Completed"}
              </PFBadge>
            </div>
          ),
          5: (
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

  const [stateTableData, setStateTableData] = useState([]);

  const setOngoing = () => {
    setStateTableData(
      isAdmin
        ? formatTableData("ongoing")
        : employeeFormatTableData(allOrders, "ongoing")
    );
  };

  const setCompleted = () => {
    setStateTableData(
      isAdmin
        ? formatTableData("completed")
        : employeeFormatTableData(allOrders, "completed")
    );
  };

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
  };

  const setFilterData = (items: any) => {
    const ongoingCount = items.filter((item: any) => !item.processed).length;
    const completedCount = items.filter((item: any) => item.processed).length;
    const allOrdersCount = items.length;
    setTabValue((prev) =>
      prev.map((item) => ({
        ...item,
        value:
          item.id === 1
            ? ongoingCount
            : item.id === 2
            ? completedCount
            : allOrdersCount,
      }))
    );
  };

  const handleFetchOrders = useCallback(async () => {
    try {
      const { data } = await getBusinessOrders();
      const ordersData = data.map((item: any) => ({
        id: item.id,
        date: formatDateWithString(item.createdAt),
        time: "12pm - 4pm",
        amount: item.checkoutItems.reduce((total: any, item: any) => {
          const subTotal = item.pantryItem.price * item.quantity;
          return total + subTotal;
        }, 0),
        status: item.processed ? "completed" : "ongoing",
        meal: item.checkoutItems.map(
          (orderItem: any) =>
            `${orderItem.pantryItem.name} (${orderItem.quantity})`
        ),
      }));
      setAllOrders(ordersData);
      setStateTableData(employeeFormatTableData(ordersData));
      setFilterData(data);
      setUserTabOrder(data.length);
    } catch (error) {
      console.log(error);
    }
  }, [employeeFormatTableData, setUserTabOrder]);

  useEffect(() => {
    handleFetchOrders();
  }, [handleFetchOrders]);

  return {
    headers: isAdmin ? headers : employeeHeaders,
    tableData: stateTableData,
    triggerComponent,
    triggerFilterComponent,
    filterDropdownOptions,
    isDateOpen,
    isTeamFilterOpen,
    setIsTeamFilterOpen,
    onDateClose,
    openDateModal,
    anchorPosition,
    setOngoing,
    setCompleted,
    setAll,
    onCloseCancelOrder,
    onOpenCancelOrder,
    isCancelOrderOpen,
    navigateToSettings,
    onClickFilter,
    tabValue,
    isGroupFilterOpen,
    activeFilters,
    setActiveFilters,
    setIsGroupFilterOpen,
  };
};

export default useOrdersPage;

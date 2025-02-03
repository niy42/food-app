import { useDashboardLayout } from "@/components/DashboardLayout/hooks/useDashboardLayout";
import { useEffect, useState } from "react";

export const useOrdersPage = ({
  setOngoing,
  setCompleted,
  setAll,
}: {
  setOngoing?: () => void;
  setCompleted?: () => void;
  setAll?: () => void;
}) => {
  const [allOrders, setAllOrders] = useState(null);
  const { handleFetchUserOrders } = useDashboardLayout();
  const filterBy = [
    {
      name: "Ongoing/Incoming",
      value: 0,
      isFilter: false,
    },
    {
      name: "Completed",
      value: 0,
      isFilter: false,
    },
    {
      name: "All orders",
      value: 0,
      isFilter: true,
    },
  ];

  const [filterValue, setFilterValue] = useState(filterBy);

  const onClickFilter = (data: {
    name: string;
    value: number;
    isFilter: boolean;
  }) => {
    setFilterValue(
      filterValue.map((item) => ({
        ...item,
        isFilter: data.name === item.name,
      }))
    );
    if (data.name === "Completed") {
      setCompleted?.();
    } else if (data.name === "Ongoing/Incoming") {
      setOngoing?.();
    } else {
      setAll?.();
    }
  };

  const handleFetchOrders = async () => {
    try {
      const data = await handleFetchUserOrders();
      setAllOrders(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleFetchOrders();
  }, []);

  return {
    filterValue,
    onClickFilter,
    allOrders,
  };
};

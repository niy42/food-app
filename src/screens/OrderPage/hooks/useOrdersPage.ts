import { useState } from "react";

export const useOrdersPage = ({
  setOngoing,
  setCompleted,
  setAll,
}: {
  setOngoing?: () => void;
  setCompleted?: () => void;
  setAll?: () => void;
}) => {
  const filterBy = [
    {
      name: "Ongoing/Incoming",
      value: 10,
      isFilter: false,
    },
    {
      name: "Completed",
      value: 38,
      isFilter: false,
    },
    {
      name: "All orders",
      value: 50,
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
  return {
    filterValue,
    onClickFilter,
  };
};

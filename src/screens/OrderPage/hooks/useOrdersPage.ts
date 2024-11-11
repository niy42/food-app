import { useState } from "react";

export const useOrdersPage = () => {
  const filterBy = [
    {
      name: "Ongoing/Incoming",
      value: 10,
      isFilter: true,
    },
    {
      name: "Completed",
      value: 38,
      isFilter: false,
    },
    {
      name: "All orders",
      value: 50,
      isFilter: false,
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
  };
  return {
    filterValue,
    onClickFilter,
  };
};

import { Typography } from "@mui/material";
import React from "react";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { PFTable } from "@/components/PFTable";

const OrderPage = () => {
  const tableData = [
    {
      name: "Miracle",
      age: 21,
    },
    {
      name: "Miracle",
      age: 21,
    },
    {
      name: "Miracle",
      age: 21,
    },
    {
      name: "Miracle",
      age: 21,
    },
  ];
  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-row items-center justify-between">
        <Typography className="text-2xl font-bold !font-cormorant">
          Orders
        </Typography>
        <button className="bg-white flex flex-row items-center justify-center rounded-full py-[5px] px-3">
          <FilterAltOutlinedIcon />
          Filter by
        </button>
      </div>
      <div className="flex flex-row items-start gap-x-3 text-sm">
        <button className="rounded-3xl bg-pfOrange py-[5px] px-3">
          All orders{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg">50</span>
        </button>
        <button className="rounded-3xl bg-white py-[5px] px-3">
          Ongoing/upcoming{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg">10</span>
        </button>
        <button className="rounded-3xl bg-white py-[5px] px-3">
          Completed{" "}
          <span className="bg-otpBorder py-[2px] px-[7px] rounded-lg">38</span>
        </button>
      </div>
      <div>
        <PFTable tableData={tableData} isCondense/>
      </div>
    </div>
  );
};

export default OrderPage;

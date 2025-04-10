import Image from "next/image";
import React from "react";
import DefaultImage from "@/assets/image/pf-default.jpg";
import { Typography } from "@mui/material";
import { CashViewer } from "../CashViewer";
import Checkbox from "@/assets/svg/Checkbox.svg";

const SelectiveMealCard = () => {
  return (
    <div className="flex flex-col gap-y-2">
      <div className="relative aspect-square">
        <Image
          src={DefaultImage}
          alt="pantry-img"
          className="w-full h-full object-cover rounded-lg"
          width={150}
          height={150}
        />
        <button
          className="absolute rounded-full top-1 right-1 h-7 w-7 flex items-center justify-center bg-white"
          //   onClick={() => openPantryModal(item)}
        >
          <Checkbox />
        </button>
      </div>
      <div className="flex flex-col gap-y-1">
        <Typography className="text-sm font-medium">{"Meal name"}</Typography>
        <CashViewer
          amount={0}
          symbolClassName="text-textColorGray500 text-xs font-medium"
          valueClassName="text-textColorGray500 text-xs font-medium"
        />
      </div>
    </div>
  );
};

export default SelectiveMealCard;

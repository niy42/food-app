import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import Logo from "@/assets/svg/companyLogo.svg";
import React from "react";
import { PFDropdown } from "@/components/PFDropdown";

const ManageDelivery = () => {
  const daysOfTheWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const squareMeals = ["Breakfast (10am - 12pm)", "launch (12pm - 4pm)" , "Dinner (4pm - 6pm)"];
  return (
    <div className="bg-white h-full w-full rounded-2xl p-4">
      <div className="flex flex-col gap-y-1">
        <Typography className="!font-cormorant font-semibold">
          Profile
        </Typography>
        <Typography className="text-xs text-textColorGray500">
          Make edits to your profile
        </Typography>
      </div>
      <div className="mt-8">
        <form>
          <div className="mt-8 w-[380px] flex flex-col gap-y-2">
            <PFTextField defaultValue={"23, Obafemi Awolowo Street, Maitama,"} inputClasses="text-base text-textColor" />
            <div className="flex flex-row gap-x-3">
              <PFDropdown isForm/>
              <PFDropdown isForm/>
            </div>
          </div>

          <div className="grid grid-cols-2 mt-4">
            <div>
              <Typography className="!font-cormorant font-semibold">
                Delivery Frequency
              </Typography>
              <div className="grid grid-cols-2 mt-4 gap-3">
                {daysOfTheWeek.map((days) => (
                  <div className="flex items-center gap-3">
                    <input type="checkbox" />
                    <span className="text-sm text-textColorGray900 font-jost">{days}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Typography className="!font-cormorant font-semibold">
                Delivery Window
              </Typography>
              <div className="grid grid-cols-1 mt-4 gap-3">
                {squareMeals.map((squareMeal) => (
                  <div className="flex items-center gap-3">
                    <input type="checkbox" />
                    <span className="text-sm text-textColorGray900 font-jost">{squareMeal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <PFButton className="mt-8 !h-10 w-[145px]">Save changes</PFButton>
        </form>
      </div>
    </div>
  );
};

export default ManageDelivery;

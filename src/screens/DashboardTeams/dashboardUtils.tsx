/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { CashViewer } from "@/components/CashViewer";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFDropdown } from "@/components/PFDropdown";
import { CheckBox } from "@mui/icons-material";
import { Typography } from "@mui/material";

const dashboardUtils = () => {
  const headers = [
    <div key={0}>
      <CheckBox /> <span>Group</span>
    </div>,
    "Status",
    "Order Status",
    "Role",
    "",
  ];
  const tableGroupsRow = [
   {
    0: <div>group</div>
   },
   {
    1: <div>group</div>
   },
   {
    3: <div>group</div>
   }
  ];
  const groupTableData = [
    {
      0: (
        <Typography className="text-xs !text-textColorGray900">
          #00001
        </Typography>
      ),
      1: (
        <Typography className="text-xs !text-textColorGray900">
          13th January, 2024
        </Typography>
      ),
      2: (
        <Typography className="text-xs !text-textColor">12pm - 4pm</Typography>
      ),
      3: <Typography className="text-xs !text-textColor">4</Typography>,
      4: (
        <CashViewer
          className="text-xs"
          amount={40000}
          valueClassName="!text-textColor"
          symbolClassName="!text-textColor"
        />
      ),
      5: (
        <PFBadge className="bg-warning50 text-warning700 px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium">
          <span className="bg-warning500 h-[6px] w-[6px] rounded-full" />
          Ongoing
        </PFBadge>
      ),
      6: (
        <div className="flex flex-row gap-x-2 items-center justify-center">
          <div className="flex flex-row">
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
            <PFAvatarVisual
              imageLink={TableAvatar}
              className="w-5 h-5 rounded-full -ml-1 border border-solid border-textColor"
            />{" "}
          </div>{" "}
          <Typography className="text-xs">+5 others</Typography>
        </div>
      ),
      7: (
        <div className="!h-5 !w-5">
          <PFDropdown
            itemClassName="!px-0 !py-0"
            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
          />
        </div>
      ),
    },
  ];
  return {
    headers,
    tableGroupsRow,
  };
};
export default dashboardUtils;

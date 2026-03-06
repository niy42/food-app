/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { FC } from "react";
import { PFModal } from "../PFModal";
import { Typography } from "@mui/material";
import { PFMenuItem } from "../PFMenuItem/pfMenuItem";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import DP from "@/assets/image/dp.jpg";
import Image from "next/image";
import EmptyState from "@/assets/svg/searchEmpty.svg";
import { useRouter } from "next/navigation";
import { appendQueryParams, setDashboardTab } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";

export interface DashboardSearchProps {
  isOpen: boolean;
  onClose: () => void;
  searchResults: any | null;
  searchValue?: string;
}

const DashboardSearch: FC<DashboardSearchProps> = ({
  isOpen,
  onClose,
  searchValue,
  searchResults,
}) => {
  const modalSx = {
    alignItems: "start !important",
    justifyContent: "center",
    // top: "15%",
    "& .MuiBackdrop-root": {
      marginTop: "96px",
    },
  };
  const router = useRouter();

  const handleNavigate = (type: string, id: number) => {
    onClose();
    if (type === "user") {
      router.push(`${DashboardRoutes.teams}/${id}`);
      setDashboardTab("teams");
    } else {
      router.push(DashboardRoutes.dashboardPantry);
      setDashboardTab("pantry");
    }
  };

  return (
    <PFModal
      isOpen={isOpen}
      onClose={onClose}
      modalStyle={modalSx}
      className="!top-[100px] mt-2 -ml-3 w-[525px] h-[306px] rounded-2xl"
      disableEnforceFocus={isOpen}
      defaultTop={false}
    >
      <div className="flex flex-col gap-y-2">
        <Typography className="text-textColorGray500 text-xs">
          Search results
        </Typography>
        <div className="flex flex-col gap-y-3 overflow-y-auto max-h-[250px]">
          {!!searchResults?.length ? (
            searchResults?.map((item: any, index: number) => (
              <PFMenuItem
                onClick={() => handleNavigate(item.type, item.id)}
                className="p-0"
                menuItemClassName=" p-0 flex flex-row items-center justify-between"
                key={index}
                startItem={
                  <div className="flex flex-row items-center gap-x-3">
                    <Image
                      src={item.image || DP}
                      alt="dp"
                      className="w-9 h-9 rounded-full"
                      width={100}
                      height={100}
                    />
                    <Typography className="font-medium">{item.name}</Typography>
                  </div>
                }
                centerItem={<CancelIcon className="text-textColorGray500" />}
              />
            ))
          ) : (
            <div className="flex flex-col gap-y-3 items-center justify-center">
              <EmptyState className="w-[150px] h-[150px]" />
              <Typography className="mt-1 text-lg !font-cormorant font-bold">
                {searchValue ? "Search not found" : "Search"}
              </Typography>
              <Typography className="text-xs font-medium">
                {searchValue
                  ? "Try entering a different input for search"
                  : "Try entering search value"}
              </Typography>
            </div>
          )}
        </div>
      </div>
    </PFModal>
  );
};

export default DashboardSearch;

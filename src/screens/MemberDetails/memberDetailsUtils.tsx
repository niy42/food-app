/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useCallback, useEffect, useState } from "react";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { CashViewer } from "@/components/CashViewer";
import { Box, Typography } from "@mui/material";
import { ITEMS_PER_PAGE, MEMBERS_DETAILS_TABLE_FIELDS } from "@/constants";
import Checkbox from "@mui/material/Checkbox";
import { FetchTeamMembersById } from "@/service/team.service";
import { useParams } from "next/navigation";

const useMemberDetailsUtils = () => {
  const { id }: { id: string } = useParams();
  //   const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>(
  //     MEMBERS_DETAILS_TABLE_FIELDS.reduce((acc, _, ) => {
  //       acc[_.id] = false; // Initialize all checkboxes to false
  //       return acc;
  //     }, {} as { [key: number]: boolean })
  //   );

  const [isChecked, setIsChecked] = useState<{ [key: number]: boolean }>({});
  const [teamMember, setTeamMember] = useState(null);

  const handleHeaderCheckboxChange = () => {
    // const allChecked = Object.values(isChecked).every(
    //   (value) => value === true
    // );
    // const newCheckedState = MEMBERS_DETAILS_TABLE_FIELDS.reduce(
    //   (acc, _, index) => {
    //     acc[index + 1] = !allChecked; // Toggle all checkboxes
    //     return acc;
    //   },
    //   {} as { [key: number]: boolean }
    // );
    // setIsChecked(newCheckedState);
    // console.log(Object.values(isChecked).some((value) => value === true))
  };

  const handleCheckboxChange = (e: any, id: number) => {
    // const newCheckedState = {
    //   ...isChecked,
    //   [id]: !isChecked[id], // Toggle the clicked checkbox
    // };
    // setIsChecked(newCheckedState);
    console.log(e.target.value);
  };

  const headers = [
    <Box className="flex gap-1 items-center" key={0}>
      <Checkbox
        // checked={Object.values(isChecked).some((value) => value === true)} // Check if any are checked
        onChange={handleHeaderCheckboxChange} // Use onChange for header checkbox
      />
      <Typography>Date</Typography>
    </Box>,
    "Meals ordered",
    "Order status",
    "Amount",
  ];
  const [yes, setYes] = useState(false);

  const formatTableData = (status?: "ongoing" | "completed") =>
    MEMBERS_DETAILS_TABLE_FIELDS.map((item) => {
      const dataStatus = status ? status : item.status;
      return {
        0: (
          <div key={item.id} className="flex gap-1 items-center">
            {/* <input
              id={String(item.id)}
              // checked={isChecked[item.id]}
              onChange={() => handleCheckboxChange(item.id)}
              type="checkbox"
            /> */}
            <Checkbox checked={yes} onChange={() => setYes(!yes)} />
            <Typography className="text-xs !text-textColor">
              {item.date}
            </Typography>
          </div>
        ),
        1: (
          <Typography className="text-xs !text-textColor">
            {item.meal}
          </Typography>
        ),
        3: (
          <PFBadge
            className={`${
              dataStatus === "ongoing"
                ? "bg-warning50 text-warning700"
                : "bg-success50 text-success700"
            } px-[6px] flex flex-row items-center justify-center gap-x-[6px] rounded-full font-medium`}
          >
            <span
              className={`${
                dataStatus === "ongoing" ? "bg-warning500" : "bg-success500"
              } h-[6px] w-[6px] rounded-full`}
            />
            {dataStatus === "ongoing" ? "Ongoing" : "Completed"}
          </PFBadge>
        ),
        4: (
          <CashViewer
            className="text-xs"
            amount={item.amount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
      };
    });

  const [stateTableData, setStateTableData] = useState(
    formatTableData().slice(0, ITEMS_PER_PAGE)
  );

  const setOngoing = () => {
    setStateTableData(formatTableData("ongoing"));
  };

  const setCompleted = () => {
    setStateTableData(formatTableData("completed"));
  };

  const setAll = () => {
    setStateTableData(formatTableData());
  };

  const handleFetchTeamMember = useCallback(async () => {
    try {
      const { data } = await FetchTeamMembersById({ teamMemberId: id });
      setTeamMember(data);
    } catch (error: any) {
      setTeamMember(null);
    }
  }, [id]);

  useEffect(() => {
    handleFetchTeamMember();
  }, [handleFetchTeamMember]);

  return {
    headers,
    tableData: stateTableData,
    setOngoing,
    setCompleted,
    setAll,
    teamMember,
  };
};

export default useMemberDetailsUtils;

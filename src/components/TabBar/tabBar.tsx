/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

import { styled } from "@mui/material/styles";
import useUser from "@/utils/useUser";

export interface TabValueProps {
  name: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  component?: React.ReactNode;
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export interface TabBarProps {
  tabOptions: TabValueProps[];
  value: number | boolean;
  handleChange: (event: React.SyntheticEvent, newValue: number) => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  tabOptions,
  value,
  handleChange,
}) => {
  const { isAdmin } = useUser();
  const newTabOptions = isAdmin
    ? tabOptions
    : tabOptions.filter((item) => item.name !== "team");

  const StyledTabs = styled((props: any) => (
    <Tabs
      {...props}
      TabIndicatorProps={{
        children: <span className="MuiTabs-indicatorSpan" />,
      }}
    />
  ))({
    "& .MuiTabs-flexContainer": {
      height: "32px",
      gap: "11px",
    },
    "& .MuiTabs-indicator": {
      display: "flex",
      justifyContent: "center",
      backgroundColor: "transparent",
    },
    "& .MuiTabs-indicatorSpan": {
      maxWidth: 0,
      width: 0,
    },
  });

  const StyledTab = styled((props: any) => <Tab disableRipple {...props} />)(
    () => ({
      height: "44px",
      display: "flex",
      flexDirections: "row",
      alignItems: "center",
      justifyContent: "center",
      "& .MuiTab-icon": {
        marginRight: "6px",
      },
      "&.Mui-selected": {
        color: "#2e0352 !important",
        fontWeight: "600 !important",
        backgroundColor: "#f8c189",
        borderRadius: "40px",
        "& span.bg-badge": {
          backgroundColor: "#34405580 !important",
        },
      },
    })
  );

  return (
    <Box>
      <Box className="bg-white rounded-full px-2 h-11">
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          className="flex flex-row gap-x-3 rounded-full h-11 !min-h-11 py-[6px]"
        >
          {newTabOptions.map((item: TabValueProps, index) => (
            <StyledTab
              key={item.name}
              icon={item.icon}
              iconPosition="start"
              label={item.value}
              className={`normal-case text-textColorGray500 h-8 min-h-8 px-4 py-2 flex flex-row items-center justify-center`}
              {...a11yProps(index)}
            />
          ))}
        </StyledTabs>
      </Box>
    </Box>
  );
};

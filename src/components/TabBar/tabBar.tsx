/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import { styled } from "@mui/material/styles";
import { PFBadge } from "../PFBadge/pfBadge";
import { Typography } from "@mui/material";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface TabValueProps {
  name: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  component?: React.ReactNode;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export interface TabBarProps {
  tabOptions?: TabValueProps[];
}

export const TabBar: React.FC<TabBarProps> = ({ tabOptions }) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const StyledTabs = styled((props: any) => (
    <Tabs
      {...props}
      TabIndicatorProps={{
        children: <span className="MuiTabs-indicatorSpan" />,
      }}
    />
  ))({
    "& .MuiTabs-flexContainer": {
      height: "44px",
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
      "&.Mui-selected": {
        color: "#2e0352",
        fontWeight: 600,
        backgroundColor: "#f8c189",
        borderRadius: "40px",
      },
    })
  );

  const defaultTabOptions: TabValueProps[] = [
    {
      name: "menu",
      value: (
        <Typography>
          Menu{" "}
          <PFBadge className="bg-badgeBg py-[2px] px-3 rounded-2xl">8</PFBadge>
        </Typography>
      ),
      icon: <RadioButtonUncheckedIcon />,
    },
    {
      name: "orders",
      value: (
        <Typography>
          Orders{" "}
          <PFBadge className="bg-badgeBg py-[2px] px-3 rounded-2xl">8</PFBadge>
        </Typography>
      ),
      icon: <ShoppingCartOutlinedIcon />,
    },
    {
      name: "team",
      value: (
        <Typography>
          Teams{" "}
          <PFBadge className="bg-badgeBg py-[2px] px-3 rounded-2xl">20</PFBadge>
        </Typography>
      ),
      icon: <PeopleAltOutlinedIcon />,
    },
    {
      name: "checkout",
      value: (
        <Typography>
          Checkout{" "}
          <PFBadge className="bg-badgeBg py-[2px] px-3 rounded-2xl">10</PFBadge>
        </Typography>
      ),
      icon: <CreditCardOutlinedIcon />,
    },
  ];

  return (
    <Box>
      <Box className="bg-white rounded-full px-2 h-[60px]">
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          className="flex flex-row gap-x-3 rounded-full h-full p-2"
        >
          {(tabOptions || defaultTabOptions).map((item, index) => (
            <StyledTab
              key={item.name}
              icon={item.icon}
              iconPosition="start"
              label={item.value}
              className={`normal-case text-textColorGray500 h-11 min-h-11 px-6 py-[10px]`}
              {...a11yProps(index)}
            />
          ))}
        </StyledTabs>
      </Box>
      {(tabOptions || defaultTabOptions).map((item, index) => (
        <CustomTabPanel value={value} index={index} key={item.name}>
          {item?.component || item.name}
        </CustomTabPanel>
      ))}
    </Box>
  );
};

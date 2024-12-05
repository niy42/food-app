"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { SETTINGS_FIELDS } from "@/constants";
import Facebook from "@/assets/svg/social-fb.svg";
import Linkedin from "@/assets/svg/social-in.svg";
import Instagram from "@/assets/svg/social-ig.svg";
import Twitter from "@/assets/svg/social-tw.svg";
import useUser from "@/utils/useUser";
import { useSearchParams } from "next/navigation";

function TabPanel(props: any) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

const SettingLayout = () => {
  const [value, setValue] = useState(0);
  const { isAdmin } = useUser();
  const searchParams = useSearchParams();
  const tab = atob(searchParams.get("tab") || "");

  const handleChange = (event: any, newValue: any) => {
    console.log(newValue);
    console.log(event);
    if (newValue === 5) {
      const link = "https://pocketfood.io/#faqs";
      window.open(link, "_blank");
      return;
    }
    setValue(newValue);
  };

  useEffect(() => {
    if (tab) {
      switch (tab) {
        case "profile":
          setValue(0);
          break;
        case "pantry":
          setValue(1);
          break;
        case "notifications":
          setValue(2);
          break;
        case "subscriptions":
          setValue(3);
          break;
        case "delivery":
          setValue(4);
          break;
        default:
          break;
      }
    }
  }, []);

  const filterSettingsFields = (fields: any) => {
    return fields.filter((field: any) => {
      if (isAdmin) {
        return field.value !== "Meal schedule";
      } else {
        return field.value !== "Manage subscriptions";
      }
    });
  };
  const filteredFields = filterSettingsFields(SETTINGS_FIELDS);

  return (
    <div className="h-[calc(100vh-156px)] flex flex-row gap-x-6">
      <div className="h-full flex flex-col">
        <div className="flex flex-col gap-y-4">
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              height: "100%",
            }}
          >
            <Tabs
              TabIndicatorProps={{
                children: <span className="MuiTabs-indicatorSpan" />,
              }}
              orientation="vertical"
              value={value}
              onChange={handleChange}
              aria-label="Vertical tabs example"
              sx={{
                width: "266px",
                backgroundColor: "white",
                borderRadius: "8px",
                gap: "4px",
                padding: "6px !important",
                "& .MuiTabs-indicator": {
                  display: "none",
                  maxHeight: 0,
                  height: 0,
                },
              }}
            >
              {filteredFields.map((item: any, index: number) => (
                <Tab
                  key={index}
                  icon={item.icon}
                  iconPosition="start"
                  label={item.value}
                  className="!justify-start min-h-7 !h-9 !py-[6px] !px-3 !normal-case text-xs font-medium rounded-lg"
                  sx={{
                    "&.Mui-selected": {
                      color: "#2e0352 !important",
                      fontWeight: "600 !important",
                      backgroundColor: "#f2f4f7",
                    },
                  }}
                  {...a11yProps(index)}
                />
              ))}
            </Tabs>
          </Box>
          <div className="flex flex-col gap-y-4 bg-white rounded-lg w-[266px] px-[14px] pt-[10px] pb-5">
            <Typography className="text-xs text-textSecondaryGrey">
              Connect with us on socials
            </Typography>
            <div className="flex flex-row gap-x-4">
              <Facebook />
              <Twitter />
              <Instagram />
              <Linkedin />
            </div>
          </div>
        </div>
        <Typography className="text-xs text-textSecondaryGrey h-full w-[266px] font-medium flex items-end">
          &copy; Copyright 2024. Pocketfood Inc.
        </Typography>
      </div>
      <div className="w-full h-full">
        {filteredFields.map((item: any, index: number) => (
          <div
            key={index}
            id={`simple-tab2panel-${index}`}
            role="tab2panel"
            hidden={value !== index}
            aria-labelledby={`simple-tab2-${index}`}
            className="w-full h-full"
          >
            {value === index && (
              <Box sx={{ width: "100%", height: "100%" }}>{item.component}</Box>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingLayout;

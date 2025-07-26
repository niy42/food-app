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
import Tiktok from "@/assets/svg/social-tt.svg";
import useUser from "@/utils/useUser";
import Link from "next/link";
import { getUserPantry } from "@/service/user.profile.service";
import { useToast } from "@/utils/useToast";
import { getSettingTab, setSettingTab } from "@/utils/utils";
import MobileSetting from "../MobileSetting/mobileSetting";
import BrevoChatWidget from "../BrevoChatWidget";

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

const handleOpenChat = () => {
  if ((window as any)?.BrevoConversations) {
    (window as any).BrevoConversations("show");
    (window as any).BrevoConversations("openChat", true);
  }
};

const SettingLayout = () => {
  const [value, setValue] = useState(0);
  const { isAdmin, isEmployee } = useUser();
  const { infoToast } = useToast();
  const tab = getSettingTab();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleChange = async (event: any, newValue: any) => {
    const result = event.target.textContent.toLowerCase();
    if (isEmployee && event.target.textContent === "Meal schedule") {
      const { data } = await getUserPantry();
      if (data.length < 1) {
        infoToast("Please add meals to your pantry!");
        return setValue(1);
      }
    }
    if (isEmployee) {
      if (newValue === 5) {
        const link = "https://pocketfood.io/#faqs";
        window.open(link, "_blank");
        return;
      } else if (newValue === 6) {
        handleOpenChat();
        return;
      }
    } else {
      if (newValue === 5) {
        const link = "https://pocketfood.io/#faqs";
        window.open(link, "_blank");
        return;
      } else if (newValue === 6) {
        handleOpenChat();
        return;
      }
    }
    setSettingTab(result);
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
        case "meal schedule":
          setValue(2);
          break;
        case "notifications":
          if (isEmployee) {
            setValue(3);
          } else {
            setValue(2);
          }
          break;
        case "manage subscriptions":
          setValue(3);
          break;
        case "manage delivery":
          setValue(4);
          break;
        default:
          break;
      }
    }
  }, [tab, isEmployee]);

  useEffect(() => {
    if (!isChatOpen) {
      if ((window as any)?.BrevoConversations) {
        (window as any).BrevoConversations("hide");
      }
    }
  }, [isChatOpen]);

  useEffect(() => {
    const checkChatState = () => {
      const chatDiv = document.querySelector("#brevo-conversations");
      if (!chatDiv) return;

      setIsChatOpen(
        chatDiv.classList.contains("brevo-conversations--expanded")
      );

      const observer = new MutationObserver((mutations) => {
        mutations.forEach(() => {
          setIsChatOpen(
            chatDiv.classList.contains("brevo-conversations--expanded")
          );
        });
      });

      observer.observe(chatDiv, {
        attributes: true,
        attributeFilter: ["class"],
      });

      return () => observer.disconnect();
    };

    const timeout = setTimeout(checkChatState, 1000);

    return () => clearTimeout(timeout);
  }, []);

  const filterSettingsFields = (fields: any) => {
    return fields
      .filter((field: any) => {
        if (isAdmin) {
          return field.value !== "Meal schedule" && field.value !== "Pantry";
        } else {
          return (
            field.value !== "Manage subscriptions" &&
            field.value !== "Meal Credit"
          );
        }
      })
      .map((item: any) => {
        if (window.innerWidth < 640) {
          if (item.value === "Manage subscriptions") {
            return { ...item, value: "Subscription" };
          } else if (item.value === "Manage delivery") {
            return { ...item, value: "Delivery" };
          } else {
            return item;
          }
        } else {
          return item;
        }
      });
  };
  const filteredFields = filterSettingsFields(SETTINGS_FIELDS);

  return (
    <>
      <div className="h-[calc(100vh-156px)] sm:hidden flex flex-row gap-x-6 sm:gap-x-2">
        <div className="h-full flex flex-col">
          <div className="flex flex-col gap-y-4 justify-between flex-1">
            <Box
              sx={{
                // flexGrow: 1,
                display: "flex",
                // height: "100%",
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
                  width: {
                    xs: "150px",
                    sm: "266px",
                  },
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
                    className="!justify-start min-h-7 !h-9 !py-[6px] !px-3 !normal-case text-sm font-normal rounded-lg"
                    sx={{
                      "&.Mui-selected": {
                        color: "#2e0352 !important",
                        fontWeight: "600 !important",
                        backgroundColor: "#f2f4f7",
                        "@media (max-width: 640px)": {
                          overflow: "scroll",
                        },
                      },
                    }}
                    {...a11yProps(index)}
                  />
                ))}
              </Tabs>
            </Box>
            <div className="flex flex-col gap-y-4 bg-white rounded-lg w-[266px] sm:w-full px-[14px] pt-[10px] pb-5">
              <Typography className="text-xs text-textSecondaryGrey">
                Connect with us on socials
              </Typography>
              <div className="flex flex-row gap-x-4">
                <Link href="https://www.facebook.com/TryPocketfood?mibextid=ZbWKwL">
                  <Facebook />
                </Link>
                <Link href="https://www.tiktok.com/@pocketfood.io?_t=8rzIlQRcRNY&_r=1">
                  <Tiktok />
                </Link>
                <Link href="https://www.instagram.com/pocketfood.io?igsh=Yzd3aHhxZWY1bGt3">
                  <Instagram />
                </Link>
                <Link href="https://www.linkedin.com/company/pocketfood/">
                  <Linkedin />
                </Link>
              </div>
            </div>
          </div>
          <Typography className="text-xs mt-4 text-textSecondaryGrey w-[266px] sm:w-[150px] font-medium flex items-end">
            &copy; Copyright 2025.{" "}
            <span className="inline sm:hidden">Pocketfood Inc.</span>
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
                <Box sx={{ width: "100%", height: "100%" }}>
                  {item.component}
                </Box>
              )}
            </div>
          ))}
        </div>
      </div>
      <Box className="hidden sm:block">
        <MobileSetting filteredFields={filteredFields} />
      </Box>

      <BrevoChatWidget />
    </>
  );
};

export default SettingLayout;

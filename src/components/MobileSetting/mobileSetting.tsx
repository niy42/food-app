/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Left from "@/assets/svg/chevron-left.svg";
import Facebook from "@/assets/svg/social-fb.svg";
import Linkedin from "@/assets/svg/social-in.svg";
import Instagram from "@/assets/svg/social-ig.svg";
import Tiktok from "@/assets/svg/social-tt.svg";
import Link from "next/link";
import useUser from "@/utils/useUser";
import { getUserPantry } from "@/service/user.profile.service";
import { useToast } from "@/utils/useToast";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";

const MobileSetting = ({ filteredFields }: { filteredFields: any }) => {
  const [value, setValue] = useState<number | null>(null);
  const { isEmployee } = useUser();
  const { infoToast } = useToast();
  const { handleNavigation } = usePush();

  const handleOpenChat = () => {
    if ((window as any)?.BrevoConversations) {
      (window as any).BrevoConversations("show", true);
      (window as any).BrevoConversations("openChat", true);
    }
  };

  let title;
  let description;

  switch (value) {
    case null:
      title = "Settings";
      description = "Manage your settings";
      break;
    case 0:
      title = "Profile";
      description = "Make edits to your profile";
      break;
    case 1:
      title = "Meal Credits";
      description =
        "View your meal credit history to see used credits and covered meals.";
      break;
    case 2:
      if (isEmployee) {
        title = "Settings";
        description = "Manage your settings";
      } else {
        title = "Notifications";
        description =
          "Set when you want to receive notification before an order.";
      }
      break;
    case 3:
      title = "Manage Subscriptions";
      description =
        "Control how meals are subscribed for generally and specifically for team groups.";
      break;
    case 4:
      title = "Manage Delivery";
      description = "Setup your delivery details";
      break;
    default:
      title = "";
      description = "";
      break;
  }

  const handleChange = async (newValue: number) => {
    console.log(newValue);
    if (isEmployee && newValue === 2) {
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
    setValue(newValue);
  };

  const goBack = () => {
    if (value !== null) {
      setValue(null);
    } else {
      handleNavigation(DashboardRoutes.menu);
    }
  };

  useEffect(() => {
    return () => {
      // Hide chat when leaving the page
      if ((window as any)?.BrevoConversations) {
        (window as any).BrevoConversations("hide");
      }
    };
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const widget = document.querySelector(
        "[data-testid='conversation-widget']"
      );
      const isHidden = widget?.classList.contains("hidden"); // Or check style/display if needed

      if (isHidden) {
        console.log("Chat widget was closed");
        // You can call hide here or update state
        (window as any)?.BrevoConversations?.("hide");
      }
    });

    // Start observing once the widget is available
    const interval = setInterval(() => {
      const widget = document.querySelector(
        "[data-testid='conversation-widget']"
      );
      if (widget) {
        observer.observe(widget, {
          attributes: true,
          childList: false,
          subtree: false,
        });
        clearInterval(interval);
      }
    }, 500);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  return (
    <Box className={`flex flex-col ${value !== null ? "gap-y-1" : "gap-y-6"}`}>
      <Box className="flex flex-col gap-y-2">
        <button className="flex flex-row gap-x-2 items-center" onClick={goBack}>
          <button className="rounded-full p-1 bg-white">
            <Left />
          </button>
          <Typography className="text-textColorGray500 !text-sm">
            Back
          </Typography>
        </button>
        <Box className="!ml-4 flex flex-col space-y-1">
          <Typography className="text-xl !font-cormorant font-bold">
            {title}
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            {description}
          </Typography>
        </Box>
      </Box>

      <>
        {value === null ? (
          <Box className="flex flex-col gap-y-6 xs:gap-y-3 xs:pb-5 pb-3">
            <Box className="bg-white rounded-lg p-3 flex flex-col gap-y-4 xs:gap-y-2">
              {filteredFields.map((item: any, index: number) => (
                <button
                  key={index}
                  className="flex flex-row gap-x-3 items-center px-4 py-3 text-textSecondaryGrey"
                  onClick={() => handleChange(index)}
                >
                  {item.icon}
                  <Typography className="font-medium">{item.value}</Typography>
                </button>
              ))}
            </Box>
            <Box className="flex flex-col gap-y-4 p-3 bg-white rounded-lg">
              <Typography className="text-lg font-medium text-textSecondaryGrey">
                Connect with us on socials
              </Typography>
              <Box className="flex flex-row gap-x-4">
                <Link href="https://www.facebook.com/TryPocketfood?mibextid=ZbWKwL">
                  <Facebook className="h-8 w-8" />
                </Link>
                <Link href="https://www.tiktok.com/@pocketfood.io?_t=8rzIlQRcRNY&_r=1">
                  <Tiktok className="h-8 w-8" />
                </Link>
                <Link href="https://www.instagram.com/pocketfood.io?igsh=Yzd3aHhxZWY1bGt3">
                  <Instagram className="h-8 w-8" />
                </Link>
                <Link href="https://www.linkedin.com/company/pocketfood/">
                  <Linkedin className="h-8 w-8" />
                </Link>
              </Box>
            </Box>
            <Typography className="text-lg font-medium text-textSecondaryGrey pb-5">
              &copy; Copyright 2025. Pocketfood Inc.
            </Typography>
          </Box>
        ) : (
          <>
            {filteredFields.map((item: any, index: number) => (
              <Box key={index}>
                {value === index && (
                  <Box className="mt-5" sx={{ width: "100%", height: "100%" }}>
                    {item.respComponent || item.component}
                  </Box>
                )}
              </Box>
            ))}
          </>
        )}
      </>
    </Box>
  );
};

export default MobileSetting;

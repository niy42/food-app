/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Tooltip, Typography } from "@mui/material";
import React, { FC } from "react";
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import KosherIcon from "@/assets/svg/vegan.svg";
import PescatarianIcon from "@/assets/svg/vegetarian.svg";
import LactoseFreeIcon from "@/assets/svg/sugar-free.svg";
import DiabeticIcon from "@/assets/svg/sugar-free.svg";
import GlutenFreeIcon from "@/assets/svg/waiterlogo.svg";
import { PFBadge } from "../PFBadge/pfBadge";

interface DietaryNeedsProps {
  meal: any;
  maxNumberShown?: number;
  isCustomLayout?: boolean;
  truncateTags?: boolean;
}

export const DietaryNeeds: FC<DietaryNeedsProps> = ({
  meal,
  isCustomLayout = false,
  maxNumberShown = 2,
  truncateTags = false,
}) => {
  const renderTags: () => any = () => {
    const tags = [];
    const tagNames = [];

    if (meal?.isHalal) {
      tagNames.push("Halal");
      tags.push(
        <Tooltip
          title="Prepared with halal meats and no forbidden ingredients"
          placement="top-start"
        >
          <Typography
            key="halal"
            className={`flex flex-row gap-x-1 items-center text-xs text-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-red-500"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <Halal className="h-3.5 w-3.5" theme="primary" />
            <span style={{ fontWeight: 300 }}>Halal</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isDiabetesSugarFree) {
      tagNames.push("Diabetes/Sugar-free");
      tags.push(
        <Tooltip
          title="Low or no added sugar, diabetic-friendly options"
          placement="top-start"
        >
          <Typography
            key="diabetes-sugar-free"
            className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-red-500"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <SugarFreeIcon className="h-3.5 w-3.5" theme="primary" />
            <span style={{ fontWeight: 300 }}>Diabetes/Sugar-free</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isVegan) {
      tagNames.push("Vegan");
      tags.push(
        <Tooltip
          title="No animal products, dairy, or eggs"
          placement="top-start"
        >
          <Typography
            key="vegan"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-green-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <VeganIcon className="h-3.5 w-3.5" theme="primary" />
            Vegan
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isVegetarian) {
      tagNames.push("Vegetarian");
      tags.push(
        <Tooltip
          title="No meat or fish, may include dairy or eggs"
          placement="top-start"
        >
          <Typography
            key="vegetarian"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-green-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <VegetarianIcon className="h-3.5 w-3.5" theme="primary" />
            Vegetarian
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isSpicy) {
      tagNames.push("Spicy");
      tags.push(
        <Tooltip
          title="Highly rich in spicy ingredients nd nutrients"
          placement="top-start"
        >
          <Typography
            key="spicy"
            className={
              "flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full bg-textInitialGrey text-textColorGray500"
            }
          >
            <SpicyIcon className="h-3.5 w-3.5" theme="primary" />
            Spicy
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isDiabetic) {
      tagNames.push("Diabetic-Friendly");
      tags.push(
        <Tooltip
          title="Low or no added sugar, diabetic-friendly options"
          placement="top-start"
        >
          <Typography
            key="diabetic"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-blue-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <DiabeticIcon className="h-3.5 w-3.5" theme="primary" />{" "}
            <span style={{ fontWeight: 300 }}>Diabetic-Friendly</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isGlutenIntolerantOrSensitive) {
      tagNames.push("Gluten-Free");
      tags.push(
        <Tooltip
          title="Food made without wheat, barley, or rye"
          placement="top-start"
        >
          <Typography
            key="gluten-free"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-blue-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <GlutenFreeIcon className="h-3.5 w-3.5" theme="primary" />{" "}
            <span style={{ fontWeight: 300 }}>Gluten-Free</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isKosher) {
      tagNames.push("Kosher");
      tags.push(
        <Tooltip
          title="Follows Jewish dietary laws in ingredients and prep"
          placement="top-start"
        >
          <Typography
            key="kosher"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-red-500"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <KosherIcon className="h-3.5 w-3.5" theme="primary" />{" "}
            <span style={{ fontWeight: 300 }}>Kosher</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isLactoseIntolerant) {
      tagNames.push("Lactose-Free");
      tags.push(
        <Tooltip
          title="Dairy-free meals with lactose-free alternatives"
          placement="top-start"
        >
          <Typography
            key="lactose-free"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-blue-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <LactoseFreeIcon className="h-3.5 w-3.5" theme="primary" />{" "}
            <span style={{ fontWeight: 300 }}>Lactose-Free</span>
          </Typography>
        </Tooltip>
      );
    }

    if (meal?.isPescatarian) {
      tagNames.push("Pescatarian");
      tags.push(
        <Tooltip
          title="Includes fish but no meat or poultry"
          placement="top-start"
        >
          <Typography
            key="pescatarian"
            className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
              isCustomLayout
                ? "bg-gray-100 text-green-600"
                : "bg-textInitialGrey text-textColorGray500"
            }`}
          >
            <PescatarianIcon className="h-3.5 w-3.5" theme="primary" />{" "}
            <span style={{ fontWeight: 300 }}>Pescatarian</span>
          </Typography>
        </Tooltip>
      );
    }

    if (tags.length === 0) {
      return <Box className="h-5" />;
    }

    return (
      <>
        <Box
          className={`flex flex-row gap-2 flex-wrap h-5 ${
            truncateTags && "max-h-10"
          }`}
        >
          {truncateTags ? tags : tags.slice(0, maxNumberShown)}{" "}
          {!truncateTags && tags.length > maxNumberShown && (
            <Tooltip
              title={tagNames?.slice(maxNumberShown).join(", ")}
              placement="top-start"
            >
              <Typography>
                <PFBadge className="!text-xs text-textColorGray500 bg-textInitialGrey rounded-full px-1 flex items-center justify-center">
                  +{tags.length - maxNumberShown}
                </PFBadge>
              </Typography>
            </Tooltip>
          )}
        </Box>
      </>
    );
  };

  return <Box>{renderTags()}</Box>;
};

"use client";

import { FC } from "react";
import { Box, CardActionArea, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import styles from "./pfMediaDetailsCard.module.css";
import AddIcon from "@mui/icons-material/Add";
import { CashViewer } from "../CashViewer";

export interface PFMealDetailsCardProps {
  containerClassName?: string;
}

export const PFMealDetailsCard: FC<PFMealDetailsCardProps> = ({
  containerClassName,
}) => {
  return (
    <Card
      className={`rounded-2xl relative text-white ${styles.bg_IMG} ${containerClassName}`}
      sx={{ maxWidth: 360, height: 400 }}
    >
      <CardContent className="absolute h-full w-full p-3">
        <Box className="flex justify-end w-full">
          <CashViewer
            amount={4000}
            className="bg-white text-textColor text-xs py-1 px-2 rounded-full"
            valueClassName="font-semibold"
            symbolClassName="font-semibold"
          />
        </Box>
        <Box className=" absolute bottom-3 ">
          <Box className="flex flex-row gap-x-3 items-center">
            <Box className="flex flex-col gap-y-[5px]">
              <Typography className="font-semibold text-xs">
                Minced Irish Potatoes with gizzard
              </Typography>
              <Typography className="text-xs text-otpBorder">
                Mon - Wed
              </Typography>
            </Box>

            <CardActionArea className="basis-[15%] mr-3 rounded-full">
              <Box className="bg-orange rounded-full h-9 w-9 flex items-center justify-center">
                <AddIcon className="" />
              </Box>
            </CardActionArea>
          </Box>
        </Box>
      </CardContent>
      <Box className={`${styles.Linear_gradient_card} h-full w-full`}></Box>
    </Card>
  );
};

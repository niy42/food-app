"use client";

import { FC } from "react";
import { Box, CardActionArea, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import styles from "./pfMediaDetailsCard.module.css";
import AddIcon from "@mui/icons-material/Add";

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
      <CardContent className="absolute h-full w-full">
        <Box className="flex justify-end w-full">
          <Typography className=" w-fit py-1 px-2 rounded-full font-semibold bg-white text-textColor">
            ₦4,000
          </Typography>
        </Box>
        <Box className=" absolute bottom-3 ">
          <Box className="flex justify-between gap-10 items-center">
            <Box>
              <Typography className="!font-semibold !text-xl !w-56">
                Minced Irish Potatoes with gizzard
              </Typography>
              <Typography className="!text-sm !text-textColorGray500">
                Mon - Wed
              </Typography>
            </Box>

            <CardActionArea>
              <Box className="bg-orange rounded-full p-4">
                <AddIcon className="text-3xl" />
              </Box>
            </CardActionArea>
          </Box>
        </Box>
      </CardContent>
      <Box className={`${styles.Linear_gradient_card} h-full w-full`}></Box>
    </Card>
  );
};

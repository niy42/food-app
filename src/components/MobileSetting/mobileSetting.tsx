import { Box, Typography } from "@mui/material";
import React from "react";
import Left from "@/assets/svg/chevron-left.svg";

const MobileSetting = () => {
  return (
    <Box className="flex flex-col gap-y-6">
      <Box className="flex flex-col gap-y-2">
        <Box className="flex flex-row gap-x-2 items-center">
          <button className="rounded-full p-1 bg-white">
            <Left />
          </button>
          <Typography className="text-textColorGray500 !text-sm">Back</Typography>
        </Box>
        <Box className="flex flex-col gap-y-2">
          <Typography>Settings</Typography>
          <Typography>Manage your settings</Typography>
        </Box>
      </Box>
      <Box></Box>
    </Box>
  );
};

export default MobileSetting;

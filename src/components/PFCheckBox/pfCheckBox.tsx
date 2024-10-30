import { Box, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";

export const PFCheckBox = () => {
  return (
    <Box className="p-2">
      <Box className="flex gap-2  items-center ">
        <Checkbox />
        <Typography className="!font-medium !text-base text-textColorGray500">
          Active
        </Typography>
      </Box>
    </Box>
  );
};

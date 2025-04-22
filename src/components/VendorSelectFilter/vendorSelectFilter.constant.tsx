import { Box, Typography } from "@mui/material";

export const vendorFilterOptions = [
  {
    name: "Location",
    title: "Select Location",
    options: ["Maitama", "Kuje", "Lugbe"],
  },
  {
    name: "Dietary need",
    title: "Select Dietary need",
    options: ["Diabetes/Sugar-free", "Halal", "Vegetarian", "Vegan"],
  },
  {
    name: "Cuisine type",
    title: "Select Cuisine type",
    options: ["Local", "Continental", "Fit Farm Meals"],
  },
  {
    name: "Preferred budget",
    title: "Select a budget",
    options: [
      {
        name: "Standard",
        value: "Standard",
        component: (
          <Box className="fex flex-col gap-y-2">
            <Typography className="text-sm text-textSecondaryGrey">
              Standard
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              (Ranging from ₦4, 000 - ₦5, 000)
            </Typography>
          </Box>
        ),
      },
      {
        name: "Deluxe",
        value: "Deluxe",
        component: (
          <Box>
            <Typography className="text-sm text-textSecondaryGrey">
              Deluxe
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              (Ranging from ₦5, 100 - ₦7, 000)
            </Typography>
          </Box>
        ),
      },
      {
        name: "Deluxe Extra",
        value: "Deluxe Extra",
        component: (
          <Box>
            <Typography className="text-sm text-textSecondaryGrey">
              Deluxe Extra
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              (Ranging from ₦7, 000 - ₦8, 500)
            </Typography>
          </Box>
        ),
      },
      {
        name: "Premium",
        value: "Premium",
        component: (
          <Box>
            <Typography className="text-sm text-textSecondaryGrey">
              Premium
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              (Ranging from ₦8,600 - Upwards)
            </Typography>
          </Box>
        ),
      },
    ],
  },
];

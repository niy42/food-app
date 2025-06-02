import { Box, Typography } from "@mui/material";

export const vendorFilterOptions = [
  // {
  //   name: "Location",
  //   title: "Select Location",
  //   options: ["Maitama", "Kuje", "Lugbe"],
  //   key: "",
  // },
  {
    name: "Dietary need",
    title: "Select Dietary need",
    options: [
      {
        name: "Halal",
        value: "HALAL",
      },
      {
        name: "Diabetes/Sugar-free",
        value: "DIABETES",
      },
      {
        name: "Vegetarian",
        value: "VEGETARIAN",
      },
      { name: "Vegan", value: "VEGAN" },
      { name: "Gluten intolerant or sensitive", value: "GLUTEN" },
      { name: "Lactose intolerance", value: "LACTOSE" },
      { name: "Pescatarian", value: "PESCATARIAN" },
      { name: "Kosher", value: "KOSHER" },
    ],
    key: "dietary",
  },
  {
    name: "Cuisine type",
    title: "Select Cuisine type",
    options: [
      {
        name: "Local",
        value: "LOCAL",
      },
      {
        name: "Continental",
        value: "CONTINENTAL",
      },
      {
        name: "Fit Farm Meals",
        value: "FIT FARM MEALS",
      },
    ],
    key: "cuisineType",
  },
  {
    name: "Preferred budget",
    title: "Select a budget",
    key: "priceTier",
    options: [
      {
        name: "Standard",
        value: "STANDARD",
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
        value: "DELUXE",
        key: "",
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
        value: "DELUXE EXTRA",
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
        value: "PREMIUM",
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

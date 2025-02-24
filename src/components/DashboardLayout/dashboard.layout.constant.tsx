import { Typography } from "@mui/material";
import LogoutIcon from "@/assets/svg/log-out.svg";
import BizLogo from "@/assets/svg/companyLogo.svg";

export const USERS_LOGOUT_OPTIONS = [
  {
    name: "business",
    value: "business",
    component: (
      <Typography className="flex flex-row items-center gap-x-1 text-xs">
        <BizLogo className="h-5 w-5"/>
        Flipcoin Inc.
      </Typography>
    ),
  },
  {
    name: "logout",
    value: "logout",
    component: (
      <Typography className="flex flex-row items-center gap-x-1 text-xs">
        <LogoutIcon className="h-5 w-5"/>
        Logout
      </Typography>
    ),
  },
];

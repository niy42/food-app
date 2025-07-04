import { Typography } from "@mui/material";
import LogoutIcon from "@/assets/svg/log-out.svg";
import BizLogo from "@/assets/svg/companyLogo.svg";
import Image from "next/image";
import useUser from "@/utils/useUser";
import { removeUserSession } from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

export function Users_Logout_Options() {
  const { business, resetUserReduxData } = useUser();
  const { handleNavigation } = usePush();
  const logoutUser = async (): Promise<void> => {
    await removeUserSession();
    await resetUserReduxData();
    const link: string = AuthRoutes.login;
    // if (data) {
    //   //link = appendQueryParams(AuthRoutes.login, { role: "admin" });
    // }
    handleNavigation(link);
  };

  const USERS_LOGOUT_OPTIONS = [
    {
      name: "business",
      value: "business",
      component: (
        <Typography className="flex flex-row items-center gap-x-1 text-xs">
          {business?.logoUrl ? (
            <Image
              src={business?.logoUrl || ""}
              className="h-5 w-5 rounded-full"
              height={20}
              width={20}
              alt="business-logo"
            />
          ) : (
            <BizLogo className="h-5 w-5" />
          )}

          {business?.name}
        </Typography>
      ),
    },
    {
      name: "logout",
      value: "logout",
      component: (
        <Typography
          className="flex flex-row items-center gap-x-1 text-xs"
          onClick={() => logoutUser()}
        >
          <LogoutIcon className="h-5 w-5" />
          Logout
        </Typography>
      ),
    },
  ];
  return USERS_LOGOUT_OPTIONS;
}

// In utils/dashboardTabOptions.ts
import { Typography } from "@mui/material";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import Menu from "@/assets/svg/menu.svg";
import Orders from "@/assets/svg/shopping-cart-grey.svg";
import Team from "@/assets/svg/team.svg";
import Pantry from "@/assets/svg/bowl-food.svg";
import Checkout from "@/assets/svg/checkout-grey.svg";
import DashboardMenu from "@/screens/DashboardMenu/dashboardMenu";
import DashboardTeams from "@/screens/DashboardTeams/dashboardTeams";
import OrderPage from "@/screens/OrderPage/orderPage";
import DashboardPantry from "@/screens/DashboardPantry/dashboardPantry";
import DynamicCheckout from "@/screens/CheckOutPage/dynamicCheckout";

export interface TabValueProps {
  name: "menu" | "orders" | "team" | "pantry" | "checkout";
  value: React.ReactNode;
  icon: React.ReactNode;
  component?: React.ReactNode;
  isAdminOnly: boolean;
}

export const generateTabOptions = ({
  isAdmin,
  userPantry,
  teamMember,
  userOrder,
  userCheckout,
  setUserTabPantry,
  setTeamTabGroup,
  setUserTabOrder,
  setUserTabCheckout,
}: {
  isAdmin: boolean;
  userPantry: number;
  teamMember: number;
  userOrder: number;
  userCheckout: number;
  setUserTabPantry: React.Dispatch<React.SetStateAction<number | null>>;
  setTeamTabGroup: React.Dispatch<React.SetStateAction<number | null>>;
  setUserTabOrder: React.Dispatch<React.SetStateAction<number | null>>;
  setUserTabCheckout: React.Dispatch<React.SetStateAction<number | null>>;
}) => {
  const defaultTabOptions: TabValueProps[] = [
    {
      name: "menu",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Menu{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl sm:hidden">
            {userPantry || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Menu className="h-3 w-3" />,
      component: (
        <DashboardMenu
          setUserTabPantry={setUserTabPantry}
          setUserTabCheckout={setUserTabCheckout}
        />
      ),
      isAdminOnly: false,
    },
    {
      name: "orders",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Orders{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userOrder}
          </PFBadge>
        </Typography>
      ),
      icon: <Orders className="h-3 w-3" />,
      component: <OrderPage setUserTabOrder={setUserTabOrder} />,
      isAdminOnly: false,
    },
    {
      name: "team",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Teams{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {teamMember}
          </PFBadge>
        </Typography>
      ),
      icon: <Team className="h-3 w-3" />,
      component: <DashboardTeams setTeamTabGroup={setTeamTabGroup} />,
      isAdminOnly: true,
    },
    {
      name: "pantry",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Pantry{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userPantry || 0}
          </PFBadge>
        </Typography>
      ),
      icon: <Pantry className="h-3 w-3 text-textColor" />,
      component: <DashboardPantry setUserTabPantry={setUserTabPantry} />,
      isAdminOnly: true,
    },
    {
      name: "checkout",
      value: (
        <Typography className="text-xs flex flex-row gap-x-2 items-center justify-center">
          Checkout{" "}
          <PFBadge className="bg-badgeBg bg-opacity-70 text-xs py-[2px] px-2 rounded-2xl">
            {userCheckout}
          </PFBadge>
        </Typography>
      ),
      icon: <Checkout className="h-3 w-3" />,
      component: <DynamicCheckout setUserTabCheckout={setUserTabCheckout} />,
      isAdminOnly: false,
    },
  ];

  return isAdmin
    ? defaultTabOptions
    : defaultTabOptions.filter((item) => !item.isAdminOnly);
};

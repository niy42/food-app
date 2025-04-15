import OrderCheck from "@/assets/svg/check-circle.svg";
import Rider from "@/assets/svg/rider.svg";
import Truck from "@/assets/svg/truck.svg";
import CancelOrder from "@/assets/svg/x-square.svg";
import CheckOrder from "@/assets/svg/check-square.svg";

export const Notifications = [
  {
    text: "Vendor 001 accepted your order.",
    icon: <OrderCheck />,
  },
  {
    text: "Rider A has been assigned.",
    icon: <Rider />,
  },
  {
    text: "You order has been picked up by Rider A.",
    icon: <Truck />,
  },
  {
    text: "Order delivered successfully.",
    icon: <CheckOrder />,
  },
  {
    text: "Kitchen cubes rejected your order.",
    icon: <CancelOrder />,
  },
];

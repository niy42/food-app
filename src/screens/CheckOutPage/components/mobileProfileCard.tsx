/* eslint-disable @typescript-eslint/no-explicit-any */
import { CashViewer } from "@/components/CashViewer";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFOptionPicker } from "@/components/PFOptionPicker";
import { Box, Typography } from "@mui/material";
import DefaultProfile from "@/assets/image/dp.jpg";
import BowlFood from "@/assets/svg/bowl-food.svg";
import MoneyIcon from "@/assets/svg/money-2.svg";
import useCheckOutPageUtils from "../checkOutPageUtils";
type CheckoutItem = {
  id: number;
  quantity: number;
  pantryItem: { price: number; name: string };
  checkout: {
    total_amount_paid: string;
    user: { first_name: string; last_name: string; avatarUrl: string | null };
  };
};
const MobileProfileCard = ({ checkout }: { checkout: CheckoutItem }) => {
  const { handleRemoveFromCheckout } = useCheckOutPageUtils();

  const unitPrice = checkout.pantryItem?.price ?? 0;
  const qty = checkout.quantity ?? 0;
  const lineTotal = unitPrice * qty;

  const totalPaid = Number(checkout.checkout.total_amount_paid ?? 0);
  const balance = Math.max(lineTotal - totalPaid, 0);

  return (
    <Box className="flex flex-col gap-y-3 bg-white p-4 rounded-lg">
      <Box className="flex flex-col gap-y-1">
        <Box className="flex flex-row items-start justify-between">
          <PFAvatarVisual
            imageLink={checkout.checkout.user.avatarUrl || DefaultProfile}
            className="w-10 h-10 rounded-full"
          />
          <PFOptionPicker
            buttonClassName="text-textColorGray500 items-start"
            options={[{ renderOption: "Remove Item", value: checkout.id }]}
            onSelect={() => {
              handleRemoveFromCheckout(checkout);
            }}
          />
        </Box>
        <Typography className="font-medium">{`${checkout.checkout.user.first_name} ${checkout.checkout.user.last_name}`}</Typography>
      </Box>
      <Box className="w-[90%]">
        <Typography className="flex flex-row items-center gap-x-2 text-sm">
          <BowlFood />
          <span className="text-textColorGray500">
            {`${checkout.pantryItem?.name} (${checkout.quantity})`}
          </span>
        </Typography>
        <Typography className="flex flex-row items-center gap-x-2 text-sm">
          <MoneyIcon />
          <span className="text-textColorGray500">
            Paid:{" "}
            <CashViewer
              valueClassName="!text-sm"
              symbolClassName="!text-sm"
              amount={checkout.checkout.total_amount_paid || 0}
            />{" "}
            Balance:{" "}
            <CashViewer
              valueClassName="!text-sm"
              symbolClassName="!text-sm"
              amount={balance}
            />
          </span>
        </Typography>
      </Box>
    </Box>
  );
};

export default MobileProfileCard;

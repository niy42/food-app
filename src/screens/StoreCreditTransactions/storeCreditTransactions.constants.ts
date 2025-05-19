import dayjs from "dayjs";

export const storeCreditsData = [
  {
    source: "order 0001",
    date: dayjs(),
    status: "DEBIT",
    amount: 200000,
    balance: 140000,
  },
  {
    source: "Refund 0001",
    date: dayjs(),
    status: "CREDIT",
    amount: 200000,
    balance: 140000,
  },
  {
    source: "Refund 0001",
    date: dayjs(),
    status: "CREDIT",
    amount: 200000,
    balance: 140000,
  },
  {
    source: "order 0001",
    date: dayjs(),
    status: "DEBIT",
    amount: 200000,
    balance: 140000,
  },
];

export function storeCreditStatus(status: string) {
  switch (status) {
    case "CREDIT":
      return "bg-[#ECFDF3] text-[#12B76A]";

    default:
      return "bg-[#FFF6ED] text-[#FB6514]";
  }
}

export function storeCreditStatusMobile(status: string) {
  const normalizedStatus = status.toUpperCase();
  switch (normalizedStatus) {
    case "CREDIT":
      return "bg-[#ECFDF3] text-[#12B76A]";
    case "DEBIT":
      return "bg-[#FFF6ED] text-[#FB6514]";
    default:
      return "bg-[#E6F5E9] text-[#28C76F]";
  }
}

import dayjs from "dayjs";

export const storeCreditsData = [
  {
    source: 'order 0001',
    date: dayjs(),
    status: 'DEBIT',
    amount: 200000,
    balance: 140000
  },
  {
    source: 'Refund 0001',
    date: dayjs(),
    status: 'CREDIT',
    amount: 200000,
    balance: 140000
  },
  {
    source: 'Refund 0001',
    date: dayjs(),
    status: 'CREDIT',
    amount: 200000,
    balance: 140000
  },
  {
    source: 'order 0001',
    date: dayjs(),
    status: 'DEBIT',
    amount: 200000,
    balance: 140000
  },
]

export function storeCreditStatus(status: string){

  switch (status) {
    case 'CREDIT':
      return 'bg-[#ECFDF3] text-[#12B76A]'

    default:
      return 'bg-[#FFF6ED] text-[#FB6514]';
  }
}
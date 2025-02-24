interface SubProps {
  id: number;
  firstText: string;
  value: string;
  secondText: string;
}

export const menuItemSubData: SubProps[] = [
  {
    id: 1,
    firstText: "Standard",
    value: "STANDARD",
    secondText: "Ranging from ₦4,000 - ₦5,000 | 2 portions per plate",
  },
  {
    id: 2,
    firstText: "Deluxe",
    value: "DELUXE",
    secondText: "Ranging from ₦5,100 - ₦7,000  |  3 portions per plate",
  },
  {
    id: 3,
    firstText: "Deluxe Extra",
    value: "DELUXE EXTRA",
    secondText: "Ranging from ₦7,100 - ₦8,500  |  3 portions per plate",
  },
  {
    id: 4,
    firstText: "Premium",
    value: "PREMIUM",
    secondText: "Ranging from ₦8,600 upwards  |  4+ portions per plate",
  },
];

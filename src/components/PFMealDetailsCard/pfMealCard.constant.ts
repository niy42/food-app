type Tags = {
  name: string;
  bgColor: string;
  textColor: string;
};

interface PantryItem {
  allergy_note: string | null;
  bd_branch_id: string | null;
  bd_product_id: string;
  business: { name: string } | null;
  category: string;
  createdAt: string;
  cuisine_type: string | null;
  deletedAt: string | null;
  description: string;
  dietary: object | null;
  id: number;
  imageUrl: string;
  isActive: boolean;
  isDiabetic: boolean;
  isGlutenIntolerantOrSensitive: boolean;
  isHalal: boolean;
  isKosher: boolean;
  isLactoseIntolerant: boolean;
  isPescatarian: boolean;
  isSugarFree: boolean;
  isVegan: boolean;
  isVegetarian: boolean;
  isSpicy: boolean;
  rating?: number | null;
  name: string;
  preparation_time: string | null;
  price: number;
  price_tier: string[];
  tags?: Tags[];
  updatedAt: string;
}

export interface PantryData {
  createdAt: string;
  deletedAt: string | null;
  id: number;
  is_favorite: boolean;
  updatedAt: string;
  pantryItem: PantryItem;
}

export const optionTextField = {
  label: "Select Option",
  placeholder: "Choose an option",
  labelOnTop: true,
  labelClassName: "text-xs text-textColorGray500 mb-2",
};

export const sidesTextField = {
<<<<<<< Updated upstream
  label: "Select Side",
=======
  label: "Side",
>>>>>>> Stashed changes
  placeholder: "Choose side",
  labelOnTop: true,
  labelClassName: "text-xs text-textColorGray500 mb-2",
};

export const ingredientTextField = {
  label: "Would you like to remove any ingredient?",
  placeholder: "Choose ingredients",
  labelOnTop: true,
  labelClassName: "text-xs text-textColorGray500 mb-2",
};

export const optionList = [
  {
    name: "Mashed Irish Potatoes with Grilled Chicken",
    value: "Mashed Irish Potatoes with Grilled Chicken",
  },
  {
    name: "Fried Irish Potato Cubes with Beef Stir-fry",
    value: "Fried Irish Potato Cubes with Beef Stir-fry",
  },
  {
    name: "Irish Potato Porridge with Smoked Fish",
    value: "Irish Potato Porridge with Smoked Fish",
  },
  {
    name: "Roasted Irish Potatoes with Lamb Chops",
    value: "Roasted Irish Potatoes with Lamb Chops",
  },
  {
    name: "Creamy Irish Potato & Vegetable Stew with Turkey",
    value: "Creamy Irish Potato & Vegetable Stew with Turkey",
  },
];

export const sideList = [
  {
    name: "Steamed Vegetables",
    value: "Steamed Vegetables",
  },
  {
    name: "Coleslaw",
    value: "Coleslaw",
  },
  {
    name: "Plantain (Fried or Baked)",
    value: "Plantain (Fried or Baked)",
  },
  {
    name: "Garlic Bread",
    value: "Garlic Bread",
  },
  {
    name: "Garden Salad",
    value: "Garden Salad",
  },
  {
    name: "Grilled Corn on the Cob",
    value: "Grilled Corn on the Cob",
  },
];

export const ingredientList = [
  {
    name: "Onions",
    value: "Onions",
  },
  {
    name: "Garlic",
    value: "Garlic",
  },
  {
    name: "Salt",
    value: "Salt",
  },
  {
    name: "Pepper",
    value: "Pepper",
  },
  {
    name: "Chili or Spicy Ingredients",
    value: "Chili or Spicy Ingredients",
  },
  {
    name: "Tomatoes",
    value: "Tomatoes",
  },
];

export const tags: Tags[] = [
  {
    name: "Vegetarian Meal",
    bgColor: "bg-purple-100",
    textColor: "text-purple-800",
  },
  {
    name: "Local Dish",
    bgColor: "bg-pfOrange",
    textColor: "text-orange",
  },
  { name: "Gluten-Free", bgColor: "bg-blue-100", textColor: "text-blue-800" },
  { name: "Spicy", bgColor: "bg-red-100", textColor: "text-red-800" },
];

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setUserBusiness } from "@/redux/slice/user.slice";

interface Meal {
  name: string;
  value: string;
  component: JSX.Element;
}

export const usePaymentCard = () => {
  const dispatch = useAppDispatch();
  const business = useAppSelector((state) => state.user.business);
  const handleMealSelect = (meal: string) => {
    dispatch(setUserBusiness({ ...business, delivery_window: [meal] }));
  };
  const mealDropdownOptions: Meal[] = [
    {
      name: "Breakfast",
      value: "breakfast",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          onClick={() => handleMealSelect("Breakfast (10am - 12pm)")}
        >
          Breakfast: 10am - 12pm
        </button>
      ),
    },
    {
      name: "Lunch",
      value: "lunch",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          onClick={() => handleMealSelect("Lunch (12pm - 4pm)")}
        >
          Lunch: 12pm - 4pm
        </button>
      ),
    },
    {
      name: "Dinner",
      value: "dinner",
      component: (
        <button
          className="w-full flex flex-row items-center justify-start text-xs font-medium gap-x-2"
          onClick={() => handleMealSelect("Dinner (4pm - 6pm)")}
        >
          Dinner: 4pm - 6pm
        </button>
      ),
    },
  ];

  return { mealDropdownOptions };
};

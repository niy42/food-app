/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthRoutes } from "./routes/auth.routes";
import Notification from "@/assets/svg/bell.svg";
import FAQ from "@/assets/svg/help-circle.svg";
import Help from "@/assets/svg/message-circle.svg";
import Delivery from "@/assets/svg/package.svg";
import Profile from "@/assets/svg/user.svg";
import Pantry from "@/assets/svg/menu.svg";
import Calendar from "@/assets/svg/calendar.svg";
import Subscription from "@/assets/svg/checkout-grey.svg";
import SettingsProfile from "./screens/SettingsProfile/settingsProfile";
import ManageDelivery from "./screens/SettingsManageDelivery/manageDelivery";
import SettingsNotification from "./screens/SettingsNotifications/settingsNotification";
import SettingSubscription from "./screens/SettingSubscription/settingSubscription";
import MealSchedule from "./screens/MealSchedule/mealSchedule";
import StoreCreditCoin from "@/assets/svg/coins-light.svg";
import dynamic from "next/dynamic";
import { ComponentType } from "react";
import SettingPantry from "./screens/SettingPantry/settingPantry";
import { DashboardRoutes } from "./routes/dashboard.routes";
interface DynamicImport<T = any> {
  (): Promise<{ default: ComponentType<T> }>;
}

export const StoreCreditTransactions: ComponentType = dynamic(
  (() =>
    import("./screens/StoreCreditTransactions/storeCreditTransactions").then(
      (mod) => mod.StoreCreditTransaction as ComponentType
    )) as DynamicImport,
  { ssr: false }
);

export const ITEMS_PER_PAGE = 10;

export const AUTH_LAYOUT_URLS = [AuthRoutes.createPantry];

export const CENTERED_LAYOUT_URLS = [AuthRoutes.employeeInvite];

export const DAYS_OF_WEEK = [
  { name: "Monday", value: "MON", period: null },
  { name: "Tuesday", value: "TUE", period: null },
  { name: "Wednesday", value: "WED", period: null },
  { name: "Thursday", value: "THUR", period: null },
  { name: "Friday", value: "FRI", period: null },
  { name: "Saturday", value: "SAT", period: null },
];

export const TIME_PERIODS = [
  { name: "Breakfast (10am - 12pm)", value: "BREAKFAST" },
  { name: "Lunch (12pm - 4pm)", value: "LUNCH" },
  { name: "Dinner (4pm - 6pm)", value: "DINNER" },
];

export const COUNTRY_CODES = [
  {
    name: "",
    value: "",
  },
];

export const pantryCategories = [
  {
    id: 0,
    name: "All meals",
  },
];

export const pantryMeals = [
  {
    id: 1,
    name: "Grilled Salmon with Roasted vegetables",
    amount: 3000,
  },
  {
    id: 2,
    name: "Salvory Beef stew",
    amount: 4000,
  },
  {
    id: 3,
    name: "Spicy Chicken Curry",
    amount: 3000,
  },
  {
    id: 4,
    name: "Vegetable Stir-Fry",
    amount: 3000,
  },
  {
    id: 5,
    name: "Grilled Salmon with Roasted vegetables2",
    amount: 3000,
  },
  {
    id: 6,
    name: "Spicy Chicken Curry2",
    amount: 3000,
  },
  {
    id: 7,
    name: "Salvory Beef stew2",
    amount: 4000,
  },
  {
    id: 8,
    name: "Grilled Salmon with Roasted vegetables3",
    amount: 8000,
  },
  {
    id: 9,
    name: "Vegetable Stir-Fry2",
    amount: 5500,
  },
];

export enum apiMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}

export const MEMBERS_DETAILS_TABLE_FIELDS = [
  {
    id: 1,
    date: "13th January, 2024",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    number: 4,
    amount: 40000,
    status: "completed",
  },
  {
    id: 2,
    date: "13th January, 2024",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    number: 4,
    amount: 40000,
    status: "ongoing",
  },
  {
    id: 3,
    date: "13th January, 2024",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    number: 4,
    amount: 40000,
    status: "ongoing",
  },
  {
    id: 4,
    date: "13th January, 2024",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    number: 4,
    amount: 40000,
    status: "ongoing",
  },
];
export const MEMBERS_CHECKOUT_TABLE_FIELDS = [
  {
    id: 1,
    name: "olive",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    balance: 4,
    amountPaid: 40000,
  },
  {
    id: 2,
    name: "olive",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    balance: 4,
    amountPaid: 40000,
  },
  {
    id: 3,
    name: "olive",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    balance: 4,
    amountPaid: 40000,
  },
  {
    id: 4,
    name: "olive",
    meal: "jellof rice and beef",
    drink: "fruits salad",
    balance: 4,
    amountPaid: 40000,
  },
];
export const TABLE_FIELDS = [
  {
    id: "00001",
    date: "13th January, 2024",
    time: "12pm - 4pm",
    number: 4,
    amount: 40000,
    status: "ongoing",
    people: 6,
  },
  {
    id: "00002",
    date: "13th January, 2024",
    time: "12pm - 4pm",
    number: 4,
    amount: 40000,
    status: "completed",
    people: 6,
  },
  {
    id: "00003",
    date: "13th January, 2024",
    time: "12pm - 4pm",
    number: 4,
    amount: 40000,
    status: "ongoing",
    people: 6,
  },
  {
    id: "00004",
    date: "13th January, 2024",
    time: "12pm - 4pm",
    number: 4,
    amount: 40000,
    status: "ongoing",
    people: 6,
  },
];

//? We would add a field here called respComponent
//? only if a new component for responsiveness is to be created!

export const SETTINGS_FIELDS = [
  {
    value: "Profile",
    icon: <Profile />,
    component: <SettingsProfile />,
    path: DashboardRoutes.settingProfile,
  },
  {
    value: "Meal Credit",
    icon: <StoreCreditCoin />,
    component: <StoreCreditTransactions />,
    path: DashboardRoutes.mealCredit,
  },
  {
    value: "Pantry",
    icon: <Pantry />,
    component: <SettingPantry />,
    path: DashboardRoutes.pantry,
  },
  {
    value: "Meal schedule",
    icon: <Calendar />,
    component: <MealSchedule />,
    path: DashboardRoutes.mealSchedule,
  },
  {
    value: "Notifications",
    icon: <Notification />,
    component: <SettingsNotification />,
    path: DashboardRoutes.notifications,
  },
  {
    value: "Manage subscriptions",
    icon: <Subscription />,
    component: <SettingSubscription />,
    path: DashboardRoutes.subscriptions,
  },
  {
    value: "Manage delivery",
    icon: <Delivery />,
    component: <ManageDelivery />,
    path: DashboardRoutes.delivery,
  },
  {
    value: "FAQs",
    icon: <FAQ />,
    component: <div>Faqs</div>,
    path: ""
  },
  {
    value: "Help & Support",
    icon: <Help />,
    component: <div>Help</div>,
    path: ""
  },
];

export const SERVER_SENT_URL =
  "https://pocketfood-srv.heimdallprodev.com/api/v1/user/subscribe-events";

export const teamRoles = [
  {
    name: "Product Manager",
    value: "Product Manager",
  },
  {
    name: "Frontend Engineer",
    value: "Frontend Engineer",
  },
  {
    name: "Backend Engineer",
    value: "Backend Engineer",
  },
  {
    name: "DevOps Engineer",
    value: "DevOps Engineer",
  },
  {
    name: "Desk Operator",
    value: "Desk Operator",
  },
  {
    name: "Marketing Operations",
    value: "Marketing Operations",
  },
  {
    name: "Marketing Operations",
    value: "Marketing Operations",
  },
  {
    name: "Customer support",
    value: "Customer support",
  },
  {
    name: "Management/Leadership",
    value: "Management/Leadership",
  },
  {
    name: "Human Resource",
    value: "Human Resource",
  },
  {
    name: "Admin",
    value: "Admin",
  },
  {
    name: "Finance",
    value: "Finance",
  },
  {
    name: "Accountant",
    value: "Accountant",
  },
  {
    name: "Operations",
    value: "Operations",
  },
  {
    name: "Receptionist",
    value: "Receptionist",
  },

  {
    name: "Cleaning & Security",
    value: "Cleaning & Security",
  },
];

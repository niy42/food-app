/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import DashboardMenu from "@/screens/DashboardMenu/dashboardMenu";

import { Dispatch } from "react";

const Page = () => {
  const setUserTabPantry: Dispatch<any> = () => {};
  const setUserTabCheckout: Dispatch<any> = () => {};

  return (
    <DashboardMenu
      setUserTabPantry={setUserTabPantry}
      setUserTabCheckout={setUserTabCheckout}
    />
  );
};

export default Page;

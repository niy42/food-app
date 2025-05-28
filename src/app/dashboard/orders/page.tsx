/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import OrderPage from "@/screens/OrderPage/orderPage";
import { Dispatch } from "react";

const Page = () => {
  const setUserTabOrder: Dispatch<any> = () => {};
  return <OrderPage setUserTabOrder={setUserTabOrder} />;
};

export default Page;

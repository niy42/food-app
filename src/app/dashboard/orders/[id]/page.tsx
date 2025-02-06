import OrderDetails from "@/screens/OrderDetails/orderDetails";
import React from "react";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;
  return <OrderDetails id={id} />;
};

export default page;

"use client";
import React from "react";
import BacktoPantryPage from "@/screens/DashboardPantry/backtoPantry";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;
  const setUserTabPantry = () => {};
  return <BacktoPantryPage setUserTabPantry={setUserTabPantry} id={id} />;
};

export default page;

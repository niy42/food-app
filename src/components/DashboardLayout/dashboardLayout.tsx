"use client";

import { FC, ReactNode, createContext, useState } from "react";

export interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
  const MyContext = createContext(null);
  const [tabPantry, setTabPantry] = useState(null);
  const [tabOrders, setTabPantry] = useState(null);
  const [tabPantry, setTabPantry] = useState(null);
  const [tabPantry, setTabPantry] = useState(null);

  return (
    <MyContext.Provider value={{ value, setValue }}>
      {children}
    </MyContext.Provider>
  );
};

export default DashboardLayout;

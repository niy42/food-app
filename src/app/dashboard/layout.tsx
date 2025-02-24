import DashboardLayout from "@/components/DashboardLayout/dashboardLayout";
import React, { FC } from "react";
import { LayoutProps } from "../auth/layout";

const Layout: FC<LayoutProps> = ({ children }) => {
  return <DashboardLayout>{children}</DashboardLayout>;
};

export default Layout;

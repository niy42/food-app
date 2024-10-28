import { AuthLayout } from "@/components/AuthLayout";
import React, { FC, ReactNode } from "react";

export interface LayoutProps {
  children: ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  return <AuthLayout>{children}</AuthLayout>;
};

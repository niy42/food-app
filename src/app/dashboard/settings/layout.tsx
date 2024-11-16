import React, { FC } from "react";
import { LayoutProps } from "@/app/auth/layout";
import SettingLayout from "@/components/SettingLayout/settingLayout";

const Layout: FC<LayoutProps> = ({ children }) => {
  return <SettingLayout>{children}</SettingLayout>;
};

export default Layout;

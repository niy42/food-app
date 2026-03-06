import React, { FC } from "react";
import SettingLayout from "@/components/SettingLayout/settingLayout";
import { LayoutProps } from "@/app/auth/layout";

const Layout: FC<LayoutProps> = ({ children }) => {
  return <SettingLayout>{children}</SettingLayout>;
};

export default Layout;

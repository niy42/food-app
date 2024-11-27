"use client";

import React, { FC, ReactNode } from "react";
import { Provider } from "react-redux";
import { persistor, store } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { PFToast } from "../PFToast";
import Layout from "./layout";

export interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Layout>{children}</Layout>
        <PFToast />
      </PersistGate>
    </Provider>
  );
};

export default DashboardLayout;

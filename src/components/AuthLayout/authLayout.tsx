"use client";

import React, { FC, ReactNode } from "react";
import LayoutImage from "@/assets/image/layoutImage.jpg";
import LogoIcon from "@/assets/svg/pf-logo.svg";
import Image from "next/image";
import { useAuthLayout } from "./hooks/useAuthLayout";
import { Provider } from "react-redux";
import { persistor, store } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { PFToast } from "../PFToast";

export interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
  const { isFixedWidth, isImgCentered } = useAuthLayout();
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className="flex flex-row gap-x-[28px] px-7 py-5 h-screen">
          <div
            className={`${
              isFixedWidth ? "basis-[70%]" : "basis-[45%]"
            } h-full rounded-3xl bg-white py-5 px-10 flex flex-col gap-y-[20px] min-w-[370px] ${isImgCentered && 'items-center'} `}
          >
            <div className="w-[169px] h-[56px]">
              <LogoIcon className="w-full h-full object-cover" />
            </div>
            {children}
          </div>
          <div className={isFixedWidth ? "basis-[30%]" : "basis-[55%]"}>
            <Image
              src={LayoutImage}
              alt="layout-image"
              objectFit="cover"
              objectPosition="center"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
        <PFToast />
      </PersistGate>
    </Provider>
  );
};

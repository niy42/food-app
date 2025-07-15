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
  const { noLayout, isImgCentered } = useAuthLayout();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {noLayout ? (
          children
        ) : (
          <div className="flex flex-row gap-x-[28px] px-7 py-6 sm:px-4 sm:py-4 h-screen">
            {/* Left Section */}
            <div className="basis-[45%] sm:w-full sm:basis-full h-full rounded-3xl bg-white py-5 sm:py-6 px-10 sm:px-4 flex flex-col gap-y-[20px] min-w-[370px] sm:min-w-[250px]">
              <div className="w-[169px] h-[56px] sm:w-[169px]">
                <LogoIcon className="w-[169px] h-[56px]" />
              </div>
              {/* Conditionally centered content */}
              <div
                className={`flex flex-col flex-1 ${
                  isImgCentered ? "items-center" : ""
                } mb-6`}
              >
                {children}
              </div>
            </div>

            {/* Right Image Section */}
            <div className="sm:hidden basis-[55%]">
              <Image
                src={LayoutImage}
                alt="layout-image"
                objectFit="cover"
                objectPosition="center"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>
        )}
        <div className="pointer-events-none">
          <PFToast />
        </div>
      </PersistGate>
    </Provider>
  );
};

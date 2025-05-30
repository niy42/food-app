/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import React, { ReactNode } from "react";
import DefaultImage from "@/assets/image/pf-default.jpg";
import Delete from "@/assets/svg/trash-2.svg";
import Image from "next/image";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { CashViewer } from "@/components/CashViewer";
import { PFModal } from "@/components/PFModal";
import CloseIcon from "@mui/icons-material/Close";
import usePantryReview from "./hooks/usePantryReview";
import { AuthRoutes } from "@/routes/auth.routes";
import CircularProgress from "@mui/material/CircularProgress";
import LogoIcon from "@/assets/svg/pf-logo.svg";

const PantryReview = (): ReactNode => {
  const {
    openModal,
    closeModal,
    isModalOpen,
    pantries,
    onHandleDelete,
    handleNavigateToDelivery,
    isLoading,
  } = usePantryReview();

  return (
    <div className="flex w-full px-7 py-12 sm:px-4 sm:py-4 min-h-screen">
      <div className="w-full rounded-3xl bg-white py-5 sm:py-6 px-10 sm:px-4 flex flex-col gap-y-[20px]">
        <div className="w-[169px] h-[56px] relative left-0">
          <LogoIcon className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-y-4">
          <div className="flex flex-col gap-y-3">
            <Typography className="text-2xl !font-cormorant font-bold">
              Review pantry
            </Typography>
            <Typography className="text-xs font-medium text-textColorGray500">
              Give a second glance at the list of meals you selected
            </Typography>
          </div>
          <div className="flex flex-col gap-y-3 h-[calc(100vh-300px)] overflow-y-auto hide-scrollbar">
            {pantries.map((item: any, index) => (
              <PFMenuItem
                key={index}
                className="!p-0"
                menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg !px-3"
                startItem={
                  <Image
                    src={item?.imageUrl || DefaultImage}
                    alt="review-img"
                    className="w-[60px] h-[60px] object-cover rounded-sm"
                    width={100}
                    height={100}
                  />
                }
                centerItem={
                  <div className="flex flex-col gap-y-1 flex-1">
                    <Typography className="font-semibold !font-cormorant">
                      {item?.name}
                    </Typography>
                    <CashViewer
                      amount={item?.price}
                      valueClassName="text-sm font-medium text-textColorGray500"
                      symbolClassName="text-sm font-medium text-textColorGray500 !font-jost"
                    />
                  </div>
                }
                endItem={
                  <Delete
                    className="text-trashRed"
                    onClick={() => openModal(item)}
                  />
                }
                centerClassName="flex-1"
              />
            ))}
          </div>
          <div className="flex flex-row items-center justify-between text-sm font-medium">
            <Link
              href={AuthRoutes.createPantry}
              className="flex flex-row items-center justify-center"
            >
              <KeyboardBackspaceIcon className="mr-2 text-sm font-medium" />
              Back
            </Link>
            <button
              className=" !h-8 bg-orange py-[6px] px-3 rounded-full text-white font-semibold text-xs"
              onClick={handleNavigateToDelivery}
            >
              {isLoading ? (
                <CircularProgress className="text-white" size={24} />
              ) : (
                "Continue"
              )}
            </button>
          </div>
          <PFModal
            isOpen={isModalOpen}
            onClose={closeModal}
            className="rounded-xl"
          >
            <div className="flex flex-col gap-y-6">
              <div className="flex flex-col gap-y-1">
                <div className="flex flex-row gap-y-1 items-center justify-between">
                  <Typography className="!font-bold !font-cormorant">
                    Remove meal from pantry
                  </Typography>
                  <CloseIcon
                    className="text-sm cursor-pointer"
                    onClick={closeModal}
                  />
                </div>
                <Typography className="text-xs text-textColorGray500">
                  Are you sure you want to remove{" "}
                  <span className="font-bold">Party Jollof with Chicken</span>{" "}
                  from the pantry?
                </Typography>
              </div>
              <div className="flex flex-row items-center gap-x-2">
                <button
                  className="flex-1 border border-solid border-otpBorder text-xs font-semibold px-3 py-[6px] rounded-full"
                  onClick={onHandleDelete}
                >
                  Yes, remove
                </button>
                <button
                  className="flex-1 bg-orange text-xs font-semibold text-white px-3 py-[6px] rounded-full"
                  onClick={closeModal}
                >
                  No, keep meal
                </button>
              </div>
            </div>
          </PFModal>
        </div>
      </div>
    </div>
  );
};

export default PantryReview;

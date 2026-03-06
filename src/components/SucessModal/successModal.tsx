/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { ReactNode } from "react";
import { PFModal } from "../PFModal";
import { Typography } from "@mui/material";
import { PFButton } from "../PFButton";
import Image from "next/image";

const SuccessModal = ({
  isOpen,
  title,
  description,
  buttonText,
  image,
  onClose,
}: {
  buttonText: string;
  image: any;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
}) => {
  return (
    <PFModal className="rounded-lg" isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center justify-center gap-y-4 max-w-[400px]">
        <Image src={image} alt="" className="h-[100px] w-[100px]" />
        <Typography className="!px-4 !text-[20px] !text-center !font-cormorant !font-bold">
          {title}
        </Typography>
        <Typography className="text-center !font-light">
          {description}
        </Typography>
        <PFButton onClick={onClose}>{buttonText}</PFButton>
      </div>
    </PFModal>
  );
};

export default SuccessModal;

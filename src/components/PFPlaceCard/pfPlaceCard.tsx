/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { FC, useState } from "react";
import { Box, CardActionArea, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Image from "next/image";
import Place from "@/assets/svg/place.svg";
import pantry from "@/assets/image/pantry.jpg";
import Star from "@/assets/image/star.png";
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import { PFModal } from "../PFModal";

export interface PFPlaceCardProps {
  containerClassName?: string;
  data?: any;
  sx?: any;
  children?: (props: {
    openModal: () => void;
    renderTags: (isCustomLayout?: boolean) => React.ReactNode;
    vendorData: {
      name: string;
      location: string;
      description: string;
      imageUrl: string;
      rating: number;
      reviews: number;
      isVegetarian?: boolean;
      isVegan?: boolean;
      isHalal?: boolean;
    };
  }) => React.ReactNode;
}

export const PFPlaceCard: FC<PFPlaceCardProps> = ({
  containerClassName,
  data,
  sx,
  children,
}) => {
  const vendor = data?.vendor;
  const [isOpen, setIsOpen] = useState(false);

  const vendorData = {
    name: vendor?.name || "Festive Flavors Catering",
    location: vendor?.location || "Maitama, Abuja · Catering Service",
    description:
      vendor?.description ||
      "Specializing in authentic Nigerian Cuisine with a modern twist. Enjoy flavors of home.",
    imageUrl: vendor?.imageUrl || pantry.src,
    rating: vendor?.rating || 4.5,
    reviews: vendor?.reviews || 215,
    isVegetarian: vendor?.isVegetarian || true,
    isVegan: vendor?.isVegan || true,
    isHalal: vendor?.isHalal || true,
  };

  const openModal = () => {
    setIsOpen(true);
  };

  const renderTags = (isCustomLayout: boolean = false) => {
    const tags = [];

    if (vendorData.isHalal) {
      tags.push(
        <Typography
          key="halal"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-green-100 text-green-700"
          }`}
        >
          <Halal className="h-3.5 w-3.5" theme="primary" />
          Halal
        </Typography>
      );
    }

    if (vendorData.isVegan) {
      tags.push(
        <Typography
          key="vegan"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-green-100 text-green-700"
          }`}
        >
          <VeganIcon className="h-3.5 w-3.5" theme="primary" />
          Vegan
        </Typography>
      );
    }

    if (vendorData.isVegetarian) {
      tags.push(
        <Typography
          key="vegetarian"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-green-100 text-green-700"
          }`}
        >
          <VegetarianIcon className="h-3.5 w-3.5" theme="primary" />
          Vegetarian
        </Typography>
      );
    }

    if (tags.length === 0) {
      return (
        <Box className="flex flex-row gap-x-2 flex-wrap">
          <Typography className="text-xs text-gray-600">
            No dietary tags available
          </Typography>
        </Box>
      );
    }

    return <Box className="flex flex-row gap-x-2 flex-wrap">{tags}</Box>;
  };

  // Modal Content for Desktop
  const DesktopModalContent = () => (
    <Box className="flex flex-row gap-x-6 p-4">
      {/* Left Section - Image and Description */}
      <Box className="flex flex-col gap-y-4 basis-[45%] w-full">
        <Box className="w-[350px] h-[250px] overflow-hidden rounded-lg">
          <Image
            src={vendorData.imageUrl}
            alt="vendor-image"
            className="w-full h-full object-cover rounded-lg"
            width={350}
            height={250}
          />
        </Box>
        <Typography className="text-2xl font-bold text-textColor !font-cormorant">
          {vendorData.name}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {vendorData.description}
        </Typography>
        <Typography className="text-sm text-textColorGray500">
          {vendorData.location}
        </Typography>
        {renderTags(true)}
      </Box>

      {/* Right Section - Additional Info */}
      <Box className="flex flex-col gap-y-6 basis-[55%]">
        <Box className="w-full flex justify-end">
          <button
            onClick={() => setIsOpen(false)}
            className="text-textColorGray500"
            aria-label="Close modal"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </Box>
        <Box>
          <Typography className="text-sm font-semibold mb-2">
            Vendor Information
          </Typography>
          <Typography className="text-sm">
            <strong>Operational Days:</strong> Mon - Fri: 8am - 6pm
          </Typography>
          <Typography className="text-sm">
            <strong>Packaging:</strong> Eco-friendly, biodegradable containers
          </Typography>
        </Box>
        <Box>
          <Typography className="text-sm font-semibold mb-2">
            Customer Reviews
          </Typography>
          <Box className="flex items-center gap-x-2 mb-2">
            {Array.from({ length: Math.floor(vendorData.rating) }).map(
              (_, index) => (
                <Image key={index} src={Star} alt="star" className="h-4 w-4" />
              )
            )}
            <Typography className="text-sm">
              {vendorData.rating} out of 5 ({vendorData.reviews} reviews)
            </Typography>
          </Box>
          <Typography className="text-sm">
            “Delicious and reliable service!” - Customer
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  // Modal Content for Mobile
  const MobileModalContent = () => (
    <Box className="flex flex-col w-full">
      <Box className="w-full h-[200px] overflow-hidden">
        <Image
          src={vendorData.imageUrl}
          alt="vendor-image"
          className="w-full h-full object-cover"
          width={400}
          height={200}
        />
      </Box>
      <Box className="p-4 flex flex-col gap-y-4">
        <Typography className="text-xl font-bold text-textColor !font-cormorant">
          {vendorData.name}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {vendorData.description}
        </Typography>
        <Typography className="text-sm text-textColorGray500">
          {vendorData.location}
        </Typography>
        {renderTags(true)}
        <Box>
          <Typography className="text-sm font-semibold mb-2">
            Vendor Information
          </Typography>
          <Typography className="text-sm">
            <strong>Operational Days:</strong> Mon - Fri: 8am - 6pm
          </Typography>
          <Typography className="text-sm">
            <strong>Packaging:</strong> Eco-friendly, biodegradable containers
          </Typography>
        </Box>
        <Box>
          <Typography className="text-sm font-semibold mb-2">
            Customer Reviews
          </Typography>
          <Box className="flex items-center gap-x-2 mb-2">
            {Array.from({ length: Math.floor(vendorData.rating) }).map(
              (_, index) => (
                <Image key={index} src={Star} alt="star" className="h-4 w-4" />
              )
            )}
            <Typography className="text-sm">
              {vendorData.rating} out of 5 ({vendorData.reviews} reviews)
            </Typography>
          </Box>
          <Typography className="text-sm">
            “Delicious and reliable service!” - Customer
          </Typography>
        </Box>
        <button
          onClick={() => setIsOpen(false)}
          className="w-full font-medium text-sm text-white bg-orange rounded-full py-2 px-4 mt-4"
          aria-label="Close modal"
        >
          Close
        </button>
      </Box>
    </Box>
  );

  return (
    <>
      <Card
        className={`rounded-xl relative ${containerClassName}`}
        elevation={0}
        sx={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          ...sx,
        }}
        role="button"
        tabIndex={0}
        onClick={openModal}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal();
          }
        }}
      >
        {children ? (
          children({ openModal, renderTags, vendorData })
        ) : (
          <CardContent className="p-4">
            <Box className="relative flex flex-col md:flex-row gap-12">
              <Box className="w-1/4 h-40 bg-gray-300 rounded-xl overflow-hidden">
                <Image
                  src={vendorData.imageUrl}
                  alt="vendor-image"
                  className="w-full h-full object-cover"
                  width={300}
                  height={144}
                />
              </Box>
              <Box className="w-full md:w-2/3 flex justify-between">
                <Box>
                  <Typography className="text-lg font-semibold text-textColor">
                    {vendorData.name}
                  </Typography>
                  <div className="flex gap-x-1 items-center justify-start">
                    <Place className="h-4 w-4 cursor-pointer" />
                    <Typography className="text-sm text-textColorGray600">
                      {vendorData.location}
                    </Typography>
                  </div>
                  <Typography className="mt-2 text-sm text-textColorGray600">
                    {vendorData.description}
                  </Typography>
                  <Box className="mt-3 flex flex-wrap gap-2">
                    {renderTags()}
                  </Box>
                </Box>
                <Box className="absolute right-0 text-right flex items-start justify-end gap-x-2">
                  <Box className="flex justify-end gap-1">
                    {Array.from({ length: Math.floor(vendorData.rating) }).map(
                      (_, index) => (
                        <Image
                          key={index}
                          src={Star}
                          alt="star"
                          className="w-4 h-4"
                        />
                      )
                    )}
                  </Box>
                  <Typography className="text-gray-400 text-xs">
                    ({vendorData.reviews} reviews)
                  </Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        )}
      </Card>

      <PFModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="w-full max-w-[900px] bg-white shadow-lg sm:rounded-2xl sm:p-6 rounded-t-2xl p-0"
      >
        <Box className="block sm:hidden">
          <DesktopModalContent />
        </Box>
        <Box className="hidden sm:block">
          <MobileModalContent />
        </Box>
      </PFModal>
    </>
  );
};

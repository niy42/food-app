"use client";

import Image from "next/image";
import React from "react";
import cancel from "@/assets/image/cancel.png";
import meal from "@/assets/image/meal.png";

const ReviewModal: React.FC = () => {
  return (
    <div className="relative w-[400px] h-auto bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <button className="absolute top-6 right-10 text-gray-500 hover:text-gray-700 cursor-pointer">
        <Image src={cancel} alt="cancel_button" height={10} width={10} />
      </button>
      <div className="flex items-center gap-3 mt-8">
        <Image
          src={meal}
          alt="Minced Irish Potatoes with gizzard"
          height={50}
          width={50}
          className="h-20 w-20 rounded-lg object-cover"
        />

        <div>
          <h3 className="text-base font-bold text-purple-900">
            Minced Irish Potatoes with gizzard
          </h3>
        </div>
      </div>

      <div className="flex flex-col mt-4">
        <p className="text-xs text-gray-600 mt-0.5">How was your meal?</p>
        <div className="flex gap-0.5 mt-4">
          {[...Array(5)].map((_, idx) => (
            <div key={idx} className="flex ml-1.5">
              <Image
                src="/image/Star.png"
                alt="star"
                height={16}
                width={16}
                className="cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 gap-3 flex flex-col">
        <label className="block text-xs font-medium text-gray-600">
          Leave a Comment
        </label>
        <textarea
          className="w-full mt-0.5 p-3 bg-gray-50 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm text-gray-600 placeholder-gray-400"
          rows={4}
          placeholder="Share your thoughts about the meal..."
        ></textarea>
      </div>

      <button
        className="w-full mt-4 bg-[#F79009] text-white text-sm font-semibold py-2.5 rounded-full hover:bg-[#de7f08] transitio"
        onClick={() => console.log("Submit Review")}
      >
        Submit Review
      </button>
    </div>
  );
};

export default ReviewModal;

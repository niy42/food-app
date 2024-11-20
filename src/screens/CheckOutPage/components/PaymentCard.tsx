import React, { useState } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, Typography } from "@mui/material";
import { CashViewer } from "@/components/CashViewer";

const PaymentCard = () => {
  return (
    <div className="container mx-auto flex flex-col gap-3 ">
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-xs text-textColorGray500 font-normal">
            Delivery address
          </h2>
          <EditOutlinedIcon className="text-lg" />
        </div>
        <div className="text-sm text-textColor font-normal">
          <p>
            23, Obafemi Awolowo Street, Maitama,
            <br /> Abuja
          </p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-4 flex flex-col gap-4">
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Order date
          </Typography>
          <p className="text-sm text-textColor font-normal">
            Mon, 24th jun 2025
          </p>
        </div>
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Delivery days
          </Typography>
          <p className="text-sm text-textColor font-normal">Mon, Wed, Fri</p>
        </div>
        <div>
          <Typography className="text-xs text-textColorGray500 font-normal mb-1">
            Delivery window
          </Typography>
          <p className="text-sm text-textColor font-normal">
            Launch (12pm - 4pm)
          </p>
        </div>
      </div>
      <Box className="bg-white rounded-lg shadow-md p-4 ">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Total amount
            </Typography>
              <CashViewer
                className="text-sm font-normal"
                amount={220000}
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
        
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
             Amount paid
            </Typography>
            <CashViewer
                className="text-sm font-normal"
                amount={120000}
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
          </div>
          <div>
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
              Delivery fees
            </Typography>
            <CashViewer
                className="text-sm font-normal"
                amount={20000}
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
          </div>
        </div>
        <div className="mt-3">
            <Typography className="text-xs text-textColorGray500 font-normal mb-1">
             Amount to be paid
            </Typography>
            <CashViewer
                className="text-base font-semibold"
                amount={120000}
                valueClassName="!text-textColor"
                symbolClassName="!text-textColor"
              />
          </div>
      </Box>
      <div className="bg-white rounded-lg shadow-md p-4">
        <button className="bg-orange text-center w-full py-2 rounded-full text-white">
          Pay now
        </button>
      </div>
    </div>
  );
};

export default PaymentCard;

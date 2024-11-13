import React, { FC, useContext } from "react";

import { Typography } from "@mui/material";

import classNames from "classnames";

import { formatAmount } from "../../utils/formatAmount";

export interface Currency {
  id: number;
  name: string;
  symbol: string;
  code?: string;
  countryCode: string;
  countryName: string;
  createdAt: string | null;
  updatedAt: string | null;
  deletedAt: string | null;
}

export const CurrencyContext = React.createContext<{ currency?: Currency }>({
  currency: {
    id: 0,
    symbol: "",
    name: "",
    code: "",
    countryCode: "",
    countryName: "",
    updatedAt: null,
    createdAt: null,
    deletedAt: null,
  },
});

interface CashViewerProps {
  amount?: number | string;
  decimal?: number;
  currencySymbol?: string;
  isSupSymbol?: boolean;
  isDiscrete?: boolean;
  symbolClassName?: string;
  valueClassName?: string;
  className?: string;
  noCurrencySymbol?: boolean;
}

export const CashViewer: FC<CashViewerProps> = ({
  amount = 0,
  decimal = 2,
  currencySymbol,
  isSupSymbol = false,
  isDiscrete = false,
  symbolClassName,
  valueClassName,
  noCurrencySymbol = false,
  ...props
}) => {
  const { currency: currencyObject } = useContext(CurrencyContext) || {};

  const displayCurrencySymbol = currencySymbol || currencyObject?.symbol || "₦";

  return (
    <Typography {...props} component="span">
      {noCurrencySymbol ? null : isSupSymbol ? (
        <sup>
          <span
            className={classNames(
              "relative top-1 text-[13px]",
              symbolClassName
            )}
          >
            {displayCurrencySymbol}
          </span>
        </sup>
      ) : (
        <span className={symbolClassName}>{displayCurrencySymbol}</span>
      )}
      <span
        className={classNames(valueClassName, {
          ["blur-[12px]"]: isDiscrete,
        })}
      >
        {formatAmount(amount, decimal)}
      </span>
    </Typography>
  );
};

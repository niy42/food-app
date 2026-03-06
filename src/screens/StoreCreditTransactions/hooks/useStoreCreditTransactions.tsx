/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useFormValidator } from "@/utils/useFormValidator";
import { storeCreditStatus } from "../storeCreditTransactions.constants";
import { Badge, Typography } from "@mui/material";
import { CashViewer } from "@/components/CashViewer";
import { capitalizeFirstLetter, dateFormatter } from "@/utils/helpers";
import classNames from "classnames";
import { getStoreCreditHistory } from "@/service/user.profile.service";
import { useEffect, useState } from "react";

interface SearchProps {
  search: string;
}
const useStoreCreditTransaction = () => {
  const formInstance = useFormValidator<SearchProps>({
    defaultValues: { search: "" },
    reValidateMode: "onChange",
  });
  const [allMealCredits, setAllMealCredit] = useState([]);
  const [isLoading, setIsLoading] = useState(false)

  const totalCreditReceived = allMealCredits?.reduce(
    (sum, item: any) => sum + (+item?.others?.amount || 0),
    0
  );
  const totalCreditBalance = allMealCredits?.reduce(
    (sum, item: any) => sum + (+item?.balance || 0),
    0
  );

  async function fetchStoreCreditHistory() {
    setIsLoading(true)
    const { data } = await getStoreCreditHistory();
    console.log(data)
    setAllMealCredit(data?.data || []);
    setIsLoading(false)
  }

  useEffect(() => {
    fetchStoreCreditHistory();
  }, []);

  const headers = ["Source", "Date", "Status", "Amount", "Balance After"];

  const formatTableData = () => {
    return allMealCredits?.map((item: any) => {
      return {
        0: (
          <div key={item?.id} className="flex gap-2 items-center py-2.5">
            {capitalizeFirstLetter(item?.paymentMethod)}
          </div>
        ),
        1: (
          <Typography className="text-xs !text-textColor py-2.5">
            {dateFormatter(item?.creditNoteDate)}
          </Typography>
        ),
        2: (
          <div className="!h-5 !w-5">
            <Badge
              className={classNames(
                "px-4 py-1 rounded-[20px]",
                storeCreditStatus(item?.status)
              )}
            >
              {capitalizeFirstLetter(item?.status || "")}
            </Badge>
          </div>
        ),
        3: (
          <CashViewer
            className="text-xs"
            amount={item?.initialAmount}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
        4: (
          <CashViewer
            className="text-xs"
            amount={item?.balance}
            valueClassName="!text-textColor"
            symbolClassName="!text-textColor"
          />
        ),
      };
    });
  };

  return {
    formInstance,
    headers,
    totalCreditReceived,
    totalCreditBalance,
    isLoading,
    tableData: formatTableData(),
  };
};

export default useStoreCreditTransaction;

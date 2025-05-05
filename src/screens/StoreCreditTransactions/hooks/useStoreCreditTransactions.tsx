/* eslint-disable @typescript-eslint/no-explicit-any */
import { useFormValidator } from "@/utils/useFormValidator";
import {
  storeCreditsData,
  storeCreditStatus,
} from "../storeCreditTransactions.constants";
import { Badge, Typography } from "@mui/material";
import { CashViewer } from "@/components/CashViewer";
import { capitalizeFirstLetter, dateFormatter } from "@/utils/helpers";
import classNames from "classnames";
import { getStoreCreditHistory } from "@/service/user.profile.service";
import { useEffect } from "react";

interface SearchProps {
  search: string;
}
function useStoreCreditTransactions() {
  const formInstance = useFormValidator<SearchProps>({
    defaultValues: { search: "" },
    reValidateMode: "onChange",
  });

  async function fetchStoreCreditHistory() {
    const { data } = await getStoreCreditHistory();
    console.log(data, "<-=----=====-");
    // setStoreCreditBalance(data)
    // setIsLoading(false)
  }

  useEffect(() => {
    fetchStoreCreditHistory();
  }, []);

  const headers = ["Source", "Date", "Status", "Amount", "Balance After"];

  const formatTableData = () => {
    return storeCreditsData.map((item: any) => {
      return {
        0: (
          <div key={item.id} className="flex gap-2 items-center py-2.5">
            {capitalizeFirstLetter(item?.source)}
          </div>
        ),
        1: (
          <Typography className="text-xs !text-textColor py-2.5">
            {dateFormatter(item?.date)}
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
              {capitalizeFirstLetter(item?.status)}
            </Badge>
          </div>
        ),
        3: (
          <CashViewer
            className="text-xs"
            amount={item?.amount}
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

  const tableData = formatTableData();

  return { formInstance, headers, tableData };
}

export default useStoreCreditTransactions;

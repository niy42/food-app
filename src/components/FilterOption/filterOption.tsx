/* eslint-disable @typescript-eslint/no-explicit-any */
import { ListItemIcon, MenuItem, MenuList, Typography } from "@mui/material";
import classNames from "classnames";
import { RadioButtonCheckedRounded as RadioIcon } from "@mui/icons-material";
import { PFInfiniteScroll } from "../PFInfiniteScroll";
import { FC } from "react";
import { DataRenderer } from "../DataRenderer";
import { PFModal } from "../PFModal";

interface FilterOptionProps {
  value: any;
  options: any[];
  onSelect?: (value: any) => void;
  hasMoreOptions?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => Promise<any>;
  title?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const FilterOption: FC<FilterOptionProps> = ({
  value,
  options = [],
  onSelect,
  hasMoreOptions,
  isLoading,
  title = "Select option",
  onLoadMore,
  isOpen,
  onClose,
}) => {
  return (
    <PFModal
      isOpen={isOpen}
      onClose={onClose}
      modalStyle={{
        borderRadius: "40px",
      }}
      className={`rounded-md`}
    >
      <div className="h-[400px] w-[300px] py-2 bg-white pb-8">
        <Typography className="pb-5 text-base !font-medium">{title}</Typography>

        <DataRenderer isLoading={isLoading} isEmpty={!options?.length}>
          {() => (
            <MenuList
              className={classNames(
                "flex flex-col gap-y-2 h-full overflow-y-scroll"
              )}
            >
              <PFInfiniteScroll
                onLoadMore={onLoadMore}
                hasMore={hasMoreOptions}
              >
                {options?.map((option, index) => (
                  <MenuItem
                    key={index}
                    onClick={() => {
                      onSelect?.(option);
                    }}
                    className="p-3 bg-[#F2F4F7]"
                  >
                    <div className="!text-wrap flex-1 !font-[350]">
                      <span>{option?.name}</span>
                    </div>
                    <ListItemIcon>
                      <RadioIcon
                        fontSize="small"
                        className={classNames(
                          "text-primary-main min-w-[20px] ml-[36px] opacity-100",
                          {
                            "!opacity-30":
                              JSON.stringify(value) ===
                              JSON.stringify(option.value),
                          }
                        )}
                      />
                    </ListItemIcon>
                  </MenuItem>
                ))}
              </PFInfiniteScroll>
            </MenuList>
          )}
        </DataRenderer>
      </div>
    </PFModal>
  );
};

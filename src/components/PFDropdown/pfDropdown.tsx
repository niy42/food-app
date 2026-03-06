/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-lines */
"use client";

import React, { ChangeEvent } from "react";

import { RadioButtonCheckedRounded as RadioIcon } from "@mui/icons-material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Typography from "@mui/material/Typography";
import MuiButton from "@mui/material/Button";

import classNames from "classnames";

import { PFInfiniteScroll } from "../PFInfiniteScroll";
import { PFTextField, PFTextFieldProps } from "../PFTextField/pfTextField";
import { useDropdown } from "./hooks/useDropdown";

import styles from "./pfDropdown.module.css";
import { DialogActions } from "@mui/material";
import CancelIcon from "@/assets/svg/cancel-light.svg";

export type DropdownValue = object | string | number | boolean | null;

export type DropdownOptionProps<T extends DropdownValue = DropdownValue> =
  | string[]
  | number[]
  | DropdownOption<T>[];
export interface DropdownOption<T extends DropdownValue = DropdownValue> {
  value: T;
  name: Exclude<DropdownValue, object>;
  component?: React.ReactNode;
  endIcon?: React.ReactNode;
  preventSelect?: boolean;
}

export interface DropdownProps<T extends DropdownValue = DropdownValue> {
  isOpen?: boolean;
  isForm?: boolean;
  keepOpen?: boolean;
  hasCheck?: boolean;
  hasSearch?: boolean;
  isLoading?: boolean;
  readOnly?: boolean;
  isMultipleSelect?: boolean;
  showSelectedOnActionDialog?: boolean;
  disabled?: boolean;
  hasClose?: boolean;
  triggerIconRequired?: boolean;
  dialogPropsHeight?: number | string;

  itemClassName?: string;
  itemTextClassName?: string;
  titleClassName?: string;
  dialogClassName?: string;
  dialogTitleClasses?: string;
  dialogBodyClassName?: string;
  textFieldClassName?: string;
  searchInputClassName?: string;
  searchContainerClassName?: string;
  listItemIconClassName?: string;
  dialogActionClassNames?: string;
  errorText?: string;
  isError?: boolean;
  menuListClassName?: string;

  textFieldProps?: PFTextFieldProps;
  placeholder?: string;
  searchPlaceholder?: string;
  maxHeight?: number;
  minWidth?: number;
  dialogWidth?: number;
  dialogWidth2?: number;
  maxDialogWidth?: number;
  title?: string;

  value?: T | DropdownOption<T>;
  options?: DropdownOptionProps<T>;
  triggerIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  triggerComponent?: React.ReactNode;
  triggerComponentClass?: string;
  selectedValues?: T[] | DropdownOption<T>[];
  dialogActionContent?: React.ReactNode;

  onSelectedValues?: (values: T[]) => void;
  dialogActionClick?: (values: any) => void;
  onClose?: () => void;
  handleClickOpen?: React.MouseEventHandler<HTMLButtonElement>;
  handleSearch?: (value: string) => void;
  onSelect?: (value: T, option: DropdownOption<T>) => void;
  onChangeValue?: (value: T, option: DropdownOption<T>) => void;
  onDisableClick?: () => void;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onLoadMore?: () => Promise<any>;
  hasMore?: boolean;
  alignDialog?: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  };
  offset?: {
    vertical?: number;
    horizontal?: number;
  };

  dialogPosition?: {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  };
  autoSearchFocus?: boolean;
}

export const PFDropdown = <T extends DropdownValue = DropdownValue>(
  props: DropdownProps<T>
) => {
  const {
    title,
    isForm,
    endIcon,
    isLoading,
    hasSearch,
    triggerIcon,
    textFieldProps,
    isMultipleSelect,
    triggerComponent,
    triggerComponentClass,
    dialogTitleClasses,
    searchContainerClassName,
    searchInputClassName,
    searchPlaceholder,
    titleClassName,
    dialogClassName,
    dialogBodyClassName,
    dialogWidth2,
    itemTextClassName,
    showSelectedOnActionDialog,
    itemClassName,
    hasCheck,
    errorText,
    listItemIconClassName,
    dialogActionContent,
    dialogActionClick,
    dialogActionClassNames,
    hasClose,
    menuListClassName,
    dialogPosition,
    autoSearchFocus = true,
    triggerIconRequired = true,
    dialogPropsHeight,
  } = props;

  const {
    open,
    search,
    selected,
    handleClose,
    handleSelect,
    triggerWidth,
    handleSearch,
    displayValue,
    anchorPosition,
    handleClickOpen,
    dropdownOptions,
    onClickTextField,
    multipleSelection,
    loadMoreOptions,
    setOpen,
    hasMoreOptions,
    dialogWidth,
    dialogHeight,
  } = useDropdown<T>(props);
  const multipleSelectionData = multipleSelection?.map((item) =>
    JSON?.parse?.(item)
  );

  const dropdownButton = () => {
    return (
      <>
        {triggerIconRequired &&
          (triggerIcon || (
            <IconButton
              size="small"
              onClick={handleClickOpen}
              className="!bg-skyblue-shade w-5 h-5 rounded-full p-0 flex items-center justify-center"
            >
              {open ? (
                <ExpandLessIcon
                  className=""
                  style={{ transform: "scale(0.8)" }}
                />
              ) : (
                <ExpandMoreIcon
                  className=""
                  style={{ transform: "scale(0.8)" }}
                />
              )}
            </IconButton>
          ))}
      </>
    );
  };

  return (
    <>
      {isForm ? (
        <PFTextField
          readOnly
          value={displayValue}
          endIcon={dropdownButton()}
          onClick={onClickTextField}
          errorText={errorText}
          {...textFieldProps}
        />
      ) : triggerComponent ? (
        <MuiButton
          className={`!rounded-full !p-0 !min-w-0 flex relative !cursor-pointer
             transition duration-150 ease-in-out hover:scale-105 active:scale-95 ${triggerComponentClass}`}
          onClick={handleClickOpen}
          role="button"
          tabIndex={0}
          classes={{ root: "!normal-case" }}
        >
          {triggerComponent}
        </MuiButton>
      ) : (
        dropdownButton()
      )}
      <Dialog
        open={open}
        onClick={(event) => event.stopPropagation()}
        onClose={handleClose}
        className={classNames(styles.dropdownSelectDialog, dialogClassName)}
        PaperProps={{
          className: classNames("!rounded-lg", dialogClassName),
          sx: {
            width: dialogWidth2 ?? dialogWidth,
            position: "absolute",
            top: dialogPosition?.top ?? anchorPosition.top,
            left: dialogPosition?.left ?? anchorPosition.left,
            right: dialogPosition?.right ?? anchorPosition.right,
            bottom: dialogPosition?.bottom ?? anchorPosition.bottom,
            minWidth: dialogWidth2 ?? dialogWidth,
            maxWidth: triggerWidth,
            height: dialogHeight || dialogPropsHeight,
            maxHeight: dialogHeight ?? dialogPropsHeight,
            margin: 0,
          },
        }}
      >
        {(title || hasSearch) && (
          <DialogTitle
            className={classNames(
              "p-4 pb-0 flex flex-row items-center justify-between",
              dialogTitleClasses
            )}
          >
            {title && (
              <>
                <Typography
                  className={classNames(
                    "bd-dropdown-title!text-xl !font-means",
                    titleClassName
                  )}
                >
                  {title}
                </Typography>
                {hasClose && <CancelIcon onClick={handleClose} />}
              </>
            )}
            {hasSearch && (
              <DropdownSearch
                value={search}
                handleSearch={handleSearch}
                inputClassName={searchInputClassName}
                containerClassName={searchContainerClassName}
                autoFocus={autoSearchFocus}
                placeholder={
                  searchPlaceholder || (title ? `Search ${title}` : "Search")
                }
              />
            )}
          </DialogTitle>
        )}
        <DialogContent className={classNames("px-3 py-0", dialogBodyClassName)}>
          {isLoading ? (
            <Box
              component="div"
              className="flex h-32 flex-col justify-center items-center"
            >
              <CircularProgress thickness={4} />
            </Box>
          ) : (
            <MenuList
              className={classNames("flex flex-col gap-y-2", menuListClassName)}
            >
              <PFInfiniteScroll
                onLoadMore={loadMoreOptions}
                hasMore={hasMoreOptions}
              >
                {dropdownOptions?.map((option, index) => (
                  <MenuItem
                    key={index}
                    onClick={(event) => handleSelect(option, event)}
                    className={classNames("p-2", itemClassName)}
                  >
                    <div
                      className={classNames(
                        "!text-wrap flex-1 !font-[350]",
                        itemTextClassName
                      )}
                    >
                      {option.component || <span>{option.name}</span>}
                    </div>
                    {(hasCheck || endIcon || option.endIcon) && (
                      <ListItemIcon className={listItemIconClassName}>
                        {endIcon || option.endIcon || (
                          <RadioIcon
                            fontSize="small"
                            className={classNames(
                              "text-[#F18313]  min-w-[20px] ml-[36px]",
                              {
                                "!opacity-30": !(isMultipleSelect
                                  ? multipleSelection.includes(
                                      JSON.stringify(option.value)
                                    )
                                  : JSON.stringify(selected) ===
                                    JSON.stringify(option.value)),
                              }
                            )}
                          />
                        )}
                      </ListItemIcon>
                    )}
                  </MenuItem>
                ))}
              </PFInfiniteScroll>
            </MenuList>
          )}
        </DialogContent>
        {dialogActionContent && (
          <DialogActions
            className={classNames(
              "flex flex-col gap-2",
              dialogActionClassNames
            )}
            onClick={() => {
              if (dialogActionClick) {
                dialogActionClick?.(
                  isMultipleSelect ? multipleSelectionData : selected
                );
                setOpen(false);
              }
            }}
          >
            {!!multipleSelectionData?.length && showSelectedOnActionDialog && (
              <Box className="flex items-center gap-2 w-full px-2 whitespace-nowrap opacity-75">
                <b className="text-sm">Selected:</b>
                {isMultipleSelect ? (
                  <Box className="flex flex-1 gap-1 overflow-x-scroll whitespace-nowrap py-1">
                    {multipleSelectionData.map((item: any, index: number) => (
                      <Typography className="text-xs" key={index}>{`${
                        item?.name
                      }${
                        multipleSelectionData?.length - 1 === index ? "." : ","
                      }`}</Typography>
                    ))}
                  </Box>
                ) : (
                  <Typography className="flex-1 text-xs">
                    {(selected as any)?.name}
                  </Typography>
                )}
              </Box>
            )}
            {dialogActionContent}
          </DialogActions>
        )}
      </Dialog>
    </>
  );
};

interface SelectSearchProps {
  handleSearch?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  value?: string;
  placeholder?: string;
  inputClassName?: string;
  containerClassName?: string;
  autoFocus?: boolean;
}

const DropdownSearch: React.FC<SelectSearchProps> = ({
  handleSearch,
  value,
  placeholder,
  inputClassName,
  containerClassName,
  autoFocus,
}) => {
  return (
    <Box className={classNames("bg-mistGray w-full", containerClassName)}>
      <PFTextField
        // isSearch
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={handleSearch}
        className={inputClassName}
      />
    </Box>
  );
};

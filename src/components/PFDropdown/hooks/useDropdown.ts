"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";

import { DropdownOption, DropdownProps, DropdownValue } from "../pfDropdown";
import { ITEMS_PER_PAGE, DEFAULT_DROPDOWN_WIDTH } from "@/utils/constants";
import {
  getDialogRenderPosition,
  getDropdownHeight,
} from "@/utils/getDalogRenderPosition";

export function useDropdown<T extends DropdownValue>(arg: DropdownProps<T>) {
  const {
    value,
    options,
    onClose,
    onSelect,
    minWidth,
    maxHeight,
    onChangeValue,
    isOpen,
    alignDialog,
    selectedValues,
    isMultipleSelect,
    onSelectedValues,
    onLoadMore,
    hasMore,
    offset,
    handleSearch: onSearch,
    dialogWidth: width,
    title,
    hasSearch,
    readOnly,
    keepOpen,
    disabled,
    onDisableClick,
  } = arg;
  const [selected, setSelected] = useState<T>();
  const [multipleSelection, setMultipleSelection] = useState<string[]>([]);
  const [triggerWidth, setTriggerWidth] = useState<number>(0);

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [anchorPosition, setAnchorPosition] = useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({});

  const dialogWidth =
    width || minWidth || triggerWidth || DEFAULT_DROPDOWN_WIDTH;
  const dialogHeight = getDropdownHeight(options, hasSearch, maxHeight, title);

  const [page, setPage] = useState(1);

  useEffect(() => {
    if (value && !selected) {
      if (typeof value === "object" && "value" in value && "name" in value) {
        setSelected(value.value as T);
      } else {
        setSelected(value as T);
      }
    }
  }, [value, selected]);

  useEffect(() => {
    if (isMultipleSelect) {
      if (selectedValues !== undefined && selectedValues?.length === 0) {
        setMultipleSelection([]);
      }
      if (selectedValues && selectedValues.length > 0) {
        const values = selectedValues.map((item) =>
          typeof item === "object" &&
          "value" in (item || {}) &&
          "name" in (item || {})
            ? ((item as DropdownOption<T>).value as T)
            : item
        );
        setMultipleSelection(values?.map((val) => JSON.stringify(val)));
      }
    }
  }, [selectedValues, isMultipleSelect]);

  useEffect(() => {
    if (isOpen !== undefined) {
      setOpen(isOpen);
    }
  }, [isOpen]);

  const handleSelect = (
    option: DropdownOption<T>,
    event: React.MouseEvent<HTMLLIElement, MouseEvent>
  ) => {
    const value = option.value;
    const stringVal = JSON.stringify(value);
    setSelected(value);
    onSelect?.(value, option);
    onChangeValue?.(value, option);

    if (isMultipleSelect) {
      const isSelected = multipleSelection.some((val) => val === stringVal);

      let newSelections: string[];

      if (isSelected) {
        newSelections = multipleSelection.filter((val) => val !== stringVal);
      } else {
        newSelections = [...multipleSelection, stringVal];
      }

      setMultipleSelection(newSelections);
      onSelectedValues?.(newSelections.map((val) => JSON.parse(val)));
    }

    if (!keepOpen) setOpen(false);
    event.stopPropagation();
  };

  const handleClickOpen = (
    event:
      | React.MouseEvent<HTMLButtonElement, MouseEvent>
      | React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (readOnly) return;

    if (disabled) {
      onDisableClick?.();

      return;
    }
    setAnchorPosition(
      getDialogRenderPosition({
        event,
        alignDialog,
        dialogHeight,
        dialogWidth,
        offset,
      })
    );
    setOpen(true);
    event.stopPropagation();
  };

  const onClickTextField = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (readOnly) return;

    if (disabled) {
      onDisableClick?.();

      return;
    }
    const { left, top, right, bottom } = getDialogRenderPosition({
      event,
      alignDialog,
      dialogHeight,
      dialogWidth,
      offset,
    });
    setAnchorPosition({ left, top: top ? top + 20 : top, right, bottom });

    setTriggerWidth(event.currentTarget.getBoundingClientRect()?.width);
    setOpen(true);
  };

  const handleClose = () => {
    onClose?.();
    setOpen(false);
  };

  const handleSearch = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = event.target.value || "";
    setPage(1);
    if (onSearch) {
      onSearch(value);

      return;
    }
    setSearch(value.toLowerCase());
  };

  const filteredDropdownOptions: DropdownOption<T>[] = useMemo(() => {
    if (
      Array.isArray(options) &&
      options?.every(
        (value) =>
          typeof value == "string" ||
          typeof value == "number" ||
          typeof value == "boolean"
      )
    ) {
      return options
        ?.filter((option) => option?.toString()?.toLowerCase().includes(search))
        ?.map((value) => ({ name: value, value } as DropdownOption<T>));
    }

    return ((options as DropdownOption<T>[]) || []).filter(
      ({ name, value }) =>
        name?.toString()?.toLowerCase()?.includes(search) ||
        value?.toString()?.toLowerCase()?.includes(search)
    );
  }, [options, search]);

  const dropdownOptions = useMemo(() => {
    if (onLoadMore) return filteredDropdownOptions;
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;

    return filteredDropdownOptions?.slice(0, end);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredDropdownOptions, page]);

  const displayValue = useMemo(() => {
    if (isMultipleSelect) {
      return multipleSelection
        ?.map((selectedValue) => {
          const selectedOption = filteredDropdownOptions.find(
            ({ value }) => JSON.stringify(value) === selectedValue
          );

          return selectedOption ? selectedOption.name : "";
        })
        .join(", ");
    }

    const selectedOption = filteredDropdownOptions?.find(
      ({ value }) => JSON.stringify(value) == JSON.stringify(selected)
    );

    return selectedOption ? selectedOption?.name : "";
  }, [isMultipleSelect, filteredDropdownOptions, multipleSelection, selected]);

  const loadMoreOptions = async () => {
    if (onLoadMore) return;
    setPage((prevPage) => prevPage + 1);

    return Promise.resolve();
  };

  return {
    open,
    search,
    selected,
    handleClose,
    triggerWidth,
    handleSearch,
    anchorPosition,
    onClickTextField,
    multipleSelection,
    handleClickOpen,
    dropdownOptions,
    handleSelect,
    displayValue,
    dialogHeight,
    dialogWidth,
    setOpen,
    loadMoreOptions: onLoadMore || loadMoreOptions,
    hasMoreOptions: onLoadMore
      ? hasMore
      : dropdownOptions?.length < filteredDropdownOptions?.length,
  };
}

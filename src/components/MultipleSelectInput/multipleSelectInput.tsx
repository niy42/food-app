"use client";

import React, { useEffect, useRef, useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import { Box, Typography } from "@mui/material";
import classNames from "classnames";

export interface MultipleSelectInputProps {
  label?: string;
  items?: string[];
  placeholder?: string;
  helperText?: string;
  className?: string;
  inputClassName?: string;
  errorText?: string;
  onAdd?: (value: string) => void;
  onRemove?: (value: string) => void;
  onChange?: (items: string[]) => void;
}

export const MultipleSelectInput: React.FC<MultipleSelectInputProps> = ({
  label,
  onAdd,
  onChange,
  onRemove,
  placeholder,
  helperText,
  errorText,
  className,
  inputClassName,
  items: initialItems = [],
  ...props
}) => {
  const [items, setItems] = useState<string[]>(initialItems || []);
  const [value, setValue] = useState<string>("");
  const scrollableContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialItems[0]?.length > 0) {
      setItems(initialItems);
    }
  }, [initialItems]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && e.currentTarget.value.trim()) {
      addItem();
    }

    if (e.key === "Enter") e.preventDefault();
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    if (e.currentTarget.value.trim()) addItem();
  };

  function addItem() {
    const newItems = [...items, value];
    setItems(newItems);
    onChange?.(newItems);
    setValue("");
    scrollToEnd();
    onAdd?.(value);
  }

  function removeItem(index: number) {
    const newItems = items.filter((_, i) => i !== index);
    onChange?.(newItems);
    setItems(newItems);
    onRemove?.(items[index]);
  }

  const scrollToEnd = () => {
    if (scrollableContainerRef.current) {
      scrollableContainerRef.current.scrollTo({
        left: scrollableContainerRef.current.scrollWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box
      className={classNames("multiple-select-input text-textColor", className)}
    >
      <Typography className="pb-1">{label}</Typography>
      <Box
        ref={scrollableContainerRef}
        className="border border-primary border-solid rounded min-h-[88px] min-w-full flex flex-row flex-wrap overflow-y-auto items-start p-3 bd-scrollbar"
      >
        {!!items[0]?.length &&
          items?.map((item, index) => (
            <Box key={index}>
              <Box className="flex gap-2 bg-badgeBg items-center h-8 mr-3 mb-2 px-3 py-2 rounded-full">
                <Typography className="font-medium !whitespace-nowrap text-textColor text-sm">
                  {item}
                </Typography>
                <CloseIcon
                  className="!w-4 !h-4 cursor-pointer text-textColor text-sm"
                  onClick={() => removeItem(index)}
                />
              </Box>
            </Box>
          ))}
        <input
          placeholder={placeholder || "Type..."}
          value={value}
          className={classNames("!border-none !outline-none flex-1 bg-transparent", inputClassName)}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleInputKeyDown}
          onBlur={handleBlur}
          {...props}
        />
      </Box>
      <Typography className="pt-1">{helperText}</Typography>
      <Typography className="pt-1 !text-sm text-danger">{errorText}</Typography>
    </Box>
  );
};

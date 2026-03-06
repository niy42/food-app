/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect } from "react";
import { PFDropdown, DropdownProps } from "../PFDropdown";
import { useGooglePlaces } from "@/utils/useGooglePlaces";

export interface AddressFieldProps extends DropdownProps<any> {
  t?: string;
  option?: any[];
  value?: string;
}

export const AddressField: FC<AddressFieldProps> = ({
  value,
  onSelect,
  ...rest
}) => {
  const { places, onSearch } = useGooglePlaces();

  useEffect(() => {
    onSearch(value || "a");
  }, []);

  return (
    <PFDropdown
      handleSearch={onSearch}
      hasSearch
      maxHeight={300}
      {...rest}
      textFieldProps={{ value: value, ...rest?.textFieldProps }}
      options={places}
      onSelect={onSelect}
    />
  );
};

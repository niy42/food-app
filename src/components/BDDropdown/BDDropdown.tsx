import { Control, Controller, FieldError } from "react-hook-form";
import {
  DropdownOption,
  DropdownProps,
  DropdownValue,
  PFDropdown,
} from "../PFDropdown";
import { PFModal } from "../PFModal";
import { PFTextField } from "../PFTextField/pfTextField";
import { useMediaQuery, useTheme } from "@mui/material";
import React, { useState, useMemo } from "react";

interface DropdownError {
  name?: FieldError;
  value?: FieldError;
}

interface BDDropdownProps<T extends DropdownValue = DropdownValue>
  extends DropdownProps<T> {
  name: string;
  control: Control;
}

export const BDDropdown = <T extends DropdownValue = DropdownValue>({
  textFieldProps,
  control,
  name,
  options,
  ...props
}: BDDropdownProps<T>) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options || [];
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const result =
      options?.filter((item: string | number | DropdownOption<T>) => {
        const rawValue = (item as DropdownOption<T>).value;
        const normalizedValue =
          typeof rawValue === "string" && rawValue
            ? rawValue.trim().toLowerCase()
            : "";
        const matches = normalizedValue.includes(normalizedQuery);
        return matches;
      }) || [];
    return result;
  }, [options, searchQuery]);

  const renderModalContent = (onChange: (value: T) => void) => (
    <div className="flex flex-col gap-2 p-4">
      <input
        type="text"
        placeholder="Search roles..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full p-2 mb-4 border border-slate-300 rounded-lg"
        aria-label="Search roles"
      />
      {filteredOptions.length ? (
        filteredOptions.map((item, idx) => {
          if (typeof item === "object" && item !== null && "value" in item) {
            return (
              <button
                key={String((item as DropdownOption<T>).value)}
                className="text-start text-textColorGray900 text-xs font-medium p-2 hover:bg-gray-100"
                onClick={() => {
                  onChange(item as T);
                  setModalOpen(false);
                }}
              >
                {String((item as DropdownOption<T>).value)}
              </button>
            );
          }
          // Fallback for string/number options
          return (
            <button
              key={String(item) + idx}
              className="text-start text-textColorGray900 text-xs font-medium p-2 hover:bg-gray-100"
              onClick={() => {
                onChange(item as T);
                setModalOpen(false);
              }}
            >
              {String(item)}
            </button>
          );
        })
      ) : (
        <div>No roles found</div>
      )}
    </div>
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <>
          {isMobile ? (
            <>
              <PFTextField
                value={value?.value || ""}
                readOnly
                inputClasses="!rounded-l-none text-textColorGray900 text-xs font-medium"
                placeholder="Select Role"
                onClick={() => setModalOpen(true)}
                errorText={
                  error?.message ||
                  (error as DropdownError)?.name?.message ||
                  (error as DropdownError)?.value?.message
                }
              />
              <PFModal
                isOpen={modalOpen}
                onClose={() => {
                  setModalOpen(false);
                  setSearchQuery("");
                }}
                width="100%"
                radius="16px 16px 0 0"
                modalStyle={{ padding: 0 }}
              >
                {renderModalContent(onChange)}
              </PFModal>
            </>
          ) : (
            <PFDropdown<T>
              {...props}
              value={value}
              onSelect={onChange}
              options={options}
              textFieldProps={{
                ...textFieldProps,
                errorText:
                  error?.message ||
                  (error as DropdownError)?.name?.message ||
                  (error as DropdownError)?.value?.message,
              }}
            />
          )}
        </>
      )}
    />
  );
};

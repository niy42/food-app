import React from "react";
import { Control, Controller } from "react-hook-form";

import classNames from "classnames";
import { PFTextField, PFTextFieldProps } from "../PFTextField/pfTextField";
import { formatAmount } from "@/utils/formatAmount";
import { formattedAmountToNumber } from "@/utils/formatNumber";

export interface BDTextFieldProps extends PFTextFieldProps {
  name: string;
  isAmount?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
}

export const BDTextField: React.FC<BDTextFieldProps> = ({
  isAmount,
  control,
  name,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, value, ...field },
        fieldState: { error },
      }) => (
        <PFTextField
          {...props}
          {...field}
          value={isAmount ? formatAmount(value || "") : value}
          onChange={(event) => {
            if (isAmount) {
              onChange(formattedAmountToNumber(event.target.value || ""));
            } else {
              onChange(event);
            }
            props?.onChange?.(event);
          }}
          labelClassName={classNames("text-base !font-[350]", props.className)}
          errorText={error?.message}
        />
      )}
    />
  );
};

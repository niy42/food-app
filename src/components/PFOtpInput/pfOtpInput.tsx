"use client";

import { FC, ReactNode, useEffect, useRef } from "react";
import ReactInputCode, { PinFieldProps } from "react-pin-field";

import classNames from "classnames";

export interface OtpInputProps extends PinFieldProps {
  containerClassName?: string;
  initialValue?: string;
  errorText?: string;
  errorClassName?: string;
  label?: string;
  labelClassName?: string;
  inputWidth?: string | number;
  inputHeight?: string | number;
  descriptionText?: ReactNode;
  descriptionClassName?: string;
  contentClassName?: string;
}
export const PFOtpInput: FC<OtpInputProps> = ({
  className,
  ref,
  containerClassName,
  length = 6,
  initialValue,
  label,
  labelClassName,
  descriptionText,
  descriptionClassName,
  inputWidth = "60px",
  inputHeight = "60px",
  contentClassName,
  ...props
}) => {
  const pinRef = useRef([]);

  useEffect(() => {
    if (pinRef.current && initialValue) {
      pinRef.current.forEach((input: { value: string }, index: number) => {
        input.value = initialValue[index] || "";
      });
    }
  }, [initialValue]);

  return (
    <div className={classNames("flex flex-col", containerClassName)}>
      {label && (
        <label className={classNames("mb-2 text-sm", labelClassName)}>
          {label}
        </label>
      )}
      <div
        className={classNames(
          "relative flex w-full flex-row justify-start gap-x-2",
          contentClassName
        )}
      >
        <ReactInputCode
          ref={initialValue ? pinRef : ref}
          length={length}
          className={classNames(
            "min-h-10 max-w-auto min-w-5 flex-1 rounded border bg-transparent text-center text-2xl font-bold text-textColor hover:scale-105 focus:scale-105 transition border-primary-main border-1 border-otpBorder",
            className
          )}
          style={{ width: inputWidth, height: inputHeight }}
          {...props}
        />
      </div>

      {descriptionText && (
        <div className={classNames("mt-2 text-sm", descriptionClassName)}>
          {descriptionText}
        </div>
      )}
    </div>
  );
};

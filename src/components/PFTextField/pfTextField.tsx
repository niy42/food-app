"use client";

import { ChangeEvent, forwardRef, ReactNode, useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  BaseTextFieldProps,
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  TextField as MUITextField,
} from "@mui/material";

import EyeHideIcon from "../../assets/svg/eyeHide.svg";
import EyeShowIcon from "../../assets/svg/eyeShow.svg";
import SearchIcon from "../../assets/svg/searchIcon.svg";
import CheckCircleIcon from "../../assets/svg/successCheckIcon.svg";

import classNames from "classnames";

export interface PFTextFieldProps extends BaseTextFieldProps {
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  errorText?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  isSearch?: boolean;
  readOnly?: boolean;
  labelOnTop?: boolean;
  isLoading?: boolean;
  isRounded?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  className?: string;
  labelClassName?: string;
  errorTextClassName?: string;
  inputClasses?: string;
  min?: number;
  max?: number;
  startAdornmentComponent?: ReactNode;
}

export const PFTextField = forwardRef<HTMLDivElement, PFTextFieldProps>(
  (
    {
      type,
      label,
      endIcon,
      startIcon,
      errorText,
      labelOnTop,
      isRounded,
      isLoading,
      isSuccess,
      readOnly,
      isSearch,
      isError,
      className,
      placeholder,
      labelClassName,
      inputClasses,
      errorTextClassName,
      min,
      max,
      variant = "outlined",
      startAdornmentComponent,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    function endItem() {
      if (type === "password")
        return (
          <IconButton
            aria-label="toggle password visibility"
            onClick={handleClickShowPassword}
          >
            {showPassword ? (
              <EyeShowIcon className="text-sm" />
            ) : (
              <EyeHideIcon className="text-sm" />
            )}
          </IconButton>
        );
      if (isLoading)
        return <CircularProgress size={18} thickness={8} disableShrink />;
      if (isSuccess) return <CheckCircleIcon className="successIcon" />;
      if (isError) return <CancelIcon className="dangerIcon" />;

      return endIcon || "";
    }

    return (
      <FormControl
        error={!!errorText}
        fullWidth={props.fullWidth === undefined ? true : props.fullWidth}
      >
        {labelOnTop && (
          <label
            className={classNames(
              "bd-text-field-label !font-[350]",
              labelClassName
            )}
          >
            {label}
          </label>
        )}
        <MUITextField
          ref={ref}
          placeholder={
            labelOnTop
              ? placeholder
              : typeof label === "string"
              ? label
              : placeholder
          }
          className={classNames(
            "!text-textColor",
            { "bd-text-field": !isSearch },
            className
          )}
          label={labelOnTop ? label : undefined}
          variant={variant}
          type={showPassword ? "text" : type}
          InputLabelProps={{ ...props.InputLabelProps }}
          InputProps={{
            startAdornment: startAdornmentComponent ? (
              <InputAdornment position="start">
                {startAdornmentComponent}
              </InputAdornment>
            ) : (
              (startIcon || isSearch) && (
                <InputAdornment position="start">
                  {startIcon || (isSearch && <SearchIcon />)}
                </InputAdornment>
              )
            ),
            endAdornment: (
              <InputAdornment position="end">{endItem()}</InputAdornment>
            ),
            classes: {
              notchedOutline: classNames({
                "!border-none": isSearch,
              }),
            },
            className: classNames(
              " !text-textColor rounded-lg text-xs",
              {
                "!rounded-full": isRounded,
                "!h-8": !isSearch,
                "bg-white !rounded-full !h-8": isSearch,
              },
              inputClasses
            ),
            inputProps: {
              className: isSearch
                ? "!placeholder-dark !placeholder:font-light"
                : "",
              ...props.inputProps,
              min,
              max,
            },
            readOnly,
          }}
          {...props}
        />
        {errorText && (
          <FormHelperText
            className={classNames("relative -left-3", errorTextClassName)}
          >
            {errorText}
          </FormHelperText>
        )}
      </FormControl>
    );
  }
);
PFTextField.displayName = "PFTextField";

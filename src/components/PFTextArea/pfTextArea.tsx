import React, { FC, ReactNode } from 'react';

import Textarea, { TextareaProps as MuiTextareaProps } from '@mui/joy/Textarea';
import { FormControl, FormHelperText, InputAdornment } from '@mui/material';

import classNames from 'classnames';

export interface TextAreaProps extends MuiTextareaProps {
  errorMessage?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  labelOnTop?: boolean;
  className?: string;
  labelClassName?: string;
  label?: string;
}

export const PFTextArea: FC<TextAreaProps> = ({
  errorMessage,
  startIcon,
  label,
  labelOnTop = false,
  className,
  labelClassName,
  ...props
}) => {
  return (
    <FormControl
      fullWidth
      error={!!errorMessage}
      className={className}
    >
      {labelOnTop && (
        <label className={classNames(labelClassName, 'mb-0  !font-[350]')}>
          {label}
        </label>
      )}
      <Textarea
        maxRows={5}
        {...props}
        placeholder={props.placeholder || ''}
        startDecorator={
          startIcon && (
            <InputAdornment position="start">{startIcon}</InputAdornment>
          )
        }
        className={classNames(
          'bd-text-area bg-transparent box-border !p-3',
          className,
        )}
      />
      {errorMessage && (
        <FormHelperText className="relative -left-3">
          {errorMessage}
        </FormHelperText>
      )}
    </FormControl>
  );
};

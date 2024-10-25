<<<<<<< HEAD
'use client';
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import {
  BaseTextFieldProps,
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  TextField as MUITextField,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { PFDynamicInput, PFDynamicTextFieldProps } from './pfDynamicInput';
import classNames from "classnames";
=======
import * as React from "react";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  PFDynamicInput,
  PFDynamicTextFieldProps,
} from "./pfDynamicInput";
>>>>>>> dev

export type PFTextFieldProps = PFDynamicTextFieldProps & {
  textFieldSelectedType?: "textField" | "formControl";
  endIcon?: React.ReactNode;
  useInputAdorment?: boolean;
  positionAdorment?: "end" | "start";
  inputType?: string;
  label?: string;
  variant?: "outlined" | "standard" | "filled";
  w?: string;
  m?: number;
  svg?: React.ElementType;
};
export function PFTextField({
  textFieldSelectedType,
  useInputAdorment,
  positionAdorment = "end",
  inputType,
  label,
  variant = "outlined",
  w = "25",
  m = 1,
  svg: SvgIcon,
  ...props
}: PFTextFieldProps) {
  const textFieldType: "textField" | "formControl" = textFieldSelectedType as
    | "textField"
    | "formControl";
  const inputAdormentPosition: "end" | "start" = positionAdorment as
    | "start"
    | "end";

  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  switch (textFieldType) {
    case "textField":
      return (
        <TextField
          label={label}
          variant={variant}
          id={`${variant}-basic`}
          sx={{ m: m, width: `${w}ch` }}
          {...(useInputAdorment
            ? {
                slotProps: {
                  input:
                    inputAdormentPosition === "start"
                      ? {
                          startAdornment: (
                            <InputAdornment position="start">
                              {SvgIcon && <SvgIcon />}
                            </InputAdornment>
                          ),
                        }
                      : inputAdormentPosition === "end"
                      ? {
                          endAdornment: (
                            <InputAdornment position="end">
                              {SvgIcon && <SvgIcon />}
                            </InputAdornment>
                          ),
                        }
                      : {},
                },
              }
            : {})}
          {...props}
        />
      );

<<<<<<< HEAD
            return  <MUITextField
                        label={label}
                        variant={variant} 
                        id={`${variant}-basic`}
                        sx={{ m: m, width: `${w}ch` }}
                        {...(useInputAdorment ? {
                            slotProps: {
                                input: inputAdormentPosition === "start" ?  {
                                    startAdornment: (
                                        <InputAdornment position="start">{SvgIcon && <SvgIcon/>}</InputAdornment>
                                      ), 
                                  } : inputAdormentPosition === "end" ? {
                                    endAdornment: (
                                        <InputAdornment position="end">{SvgIcon && <SvgIcon/>}</InputAdornment>
                                      ),
                                  } : {},
                            },
                          }: {})}
                        {...props}
                    />
           
        case "formControl":

            return  <FormControl sx={{ m: m, width: `${w}ch` }} variant={variant}>
                   <InputLabel htmlFor={`${variant}-adornment-${label}`}>{label}</InputLabel>
                <PFDynamicInput
                  variant={variant}
                  id={`${variant}-adornment-${label}`}
                  type={inputType === 'password'? showPassword ? 'text' : 'password' : inputType}
                  {...(useInputAdorment ? inputAdormentPosition === "start" ? {
=======
    case "formControl":
      return (
        <FormControl sx={{ m: m, width: `${w}ch` }} variant={variant}>
          <InputLabel htmlFor={`${variant}-adornment-${label}`}>
            {label}
          </InputLabel>
          <PFDynamicInput
            variant={variant}
            id={`${variant}-adornment-${label}`}
            type={
              inputType === "password"
                ? showPassword
                  ? "text"
                  : "password"
                : inputType
            }
            {...(useInputAdorment
              ? inputAdormentPosition === "start"
                ? {
>>>>>>> dev
                    startAdornment: (
                      <InputAdornment position="start">
                        {inputType === "password" ? (
                          <IconButton
                            aria-label={
                              showPassword
                                ? "hide the password"
                                : "display the password"
                            }
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            onMouseUp={handleMouseUpPassword}
                            edge="start"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        ) : (
                          SvgIcon && <SvgIcon />
                        )}
                      </InputAdornment>
                    ),
                  }
                : inputAdormentPosition === "end"
                ? {
                    endAdornment: (
                      <InputAdornment position="end">
                        {inputType === "password" ? (
                          <IconButton
                            aria-label={
                              showPassword
                                ? "hide the password"
                                : "display the password"
                            }
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            onMouseUp={handleMouseUpPassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
<<<<<<< HEAD
                          ) : SvgIcon && <SvgIcon/>}
                        
                        </InputAdornment>
                      )
                  } : {} : {}) }
                  label={label}
                  {...props}
                />
              </FormControl>
        default:
            return <MUITextField sx={{ m: m, width: `${w}ch` }} id={`${variant}-basic`} label={variant} variant={variant} />

      } 
};
=======
                        ) : (
                          SvgIcon && <SvgIcon />
                        )}
                      </InputAdornment>
                    ),
                  }
                : {}
              : {})}
            label={label}
            {...props}
          />
        </FormControl>
      );
    default:
      return (
        <TextField
          sx={{ m: m, width: `${w}ch` }}
          id={`${variant}-basic`}
          label={variant}
          variant={variant}
        />
      );
  }
}
>>>>>>> dev

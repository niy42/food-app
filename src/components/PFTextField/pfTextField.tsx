import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { PFDynamicInput } from './pfDynamicInput';

interface PFTextFieldProps {
    textFieldSelectedType?: "textField" | "formControl";
    useInputAdorment?: boolean;
    positionAdorment?: "end" | "start";
    inputType?: string;
    label?: string;
    variant?: 'outlined' | 'standard' | 'filled';
    w?: string;
    m?: number;

}
export function PFTextField (
    {
        textFieldSelectedType,
        useInputAdorment,
        positionAdorment = "end",
        inputType,
        label,
        variant = "outlined",
        w = "25",
        m = 1,
    }: PFTextFieldProps
) {
    const textFieldType: "textField" | "formControl" = textFieldSelectedType as "textField" | "formControl";
    const inputAdormentPosition: "end" | "start" = positionAdorment as "start" | "end";
   
const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

      switch (textFieldType) {       
        case "textField":

            return  <TextField
                        label={label}
                        variant={variant} 
                        id={`${variant}-basic`}
                        sx={{ m: m, width: `${w}ch` }}
                        {...(useInputAdorment ? {
                            slotProps: {
                                input: inputAdormentPosition === "start" ?  {
                                    startAdornment: (
                                        <InputAdornment position="start"></InputAdornment>
                                      ), 
                                  } : inputAdormentPosition === "end" ? {
                                    endAdornment: (
                                        <InputAdornment position="end"></InputAdornment>
                                      ),
                                  } : {},
                            },
                          }: {})}
                    />
           
        case "formControl":

            return  <FormControl sx={{ m: m, width: `${w}ch` }} variant={variant}>
                   <InputLabel htmlFor={`${variant}-adornment-${label}`}>{label}</InputLabel>
                <PFDynamicInput
                  variant={variant}
                  id={`${variant}-adornment-${label}`}
                  type={inputType === 'password'? showPassword ? 'text' : 'password' : inputType}
                  {...(useInputAdorment ? inputAdormentPosition === "start" ? {
                    startAdornment: (
                        <InputAdornment position="start">
                        <IconButton
                            aria-label={
                              showPassword ? 'hide the password' : 'display the password'
                            }
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            onMouseUp={handleMouseUpPassword}
                            edge="start"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                  } : inputAdormentPosition === "end" ? {
                    endAdornment: (
                        <InputAdornment position="end">
                        <IconButton
                            aria-label={
                              showPassword ? 'hide the password' : 'display the password'
                            }
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            onMouseUp={handleMouseUpPassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                  } : {} : {}) }
                  label={label}
                />
              </FormControl>
        default:
            return <TextField sx={{ m: m, width: `${w}ch` }} id={`${variant}-basic`} label={variant} variant={variant} />

      } 
};
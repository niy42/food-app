import {
  Control,
  Controller,
  UseFormClearErrors,
  UseFormSetValue,
} from "react-hook-form";

import { Box, IconButton, Tooltip, Typography } from "@mui/material";

import CircleIcon from "@/assets/svg/circle.svg";
import CircleCheckIcon from "@/assets/svg/circleCheck.svg";
import CloseIcon from "@/assets/svg/closeIcon.svg";
import ReloadIcon from "@/assets/svg/reloadIcon.svg";

import { useRegisterPassword } from "./hooks/useRegisterPasswordField";
import { RegistrationFormFieldProps } from "@/screens/Register/register.constant";
import { BDTextField } from "../FormFields/BDTextField";

export interface RegisterPasswordFieldProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  setValue: UseFormSetValue<RegistrationFormFieldProps>;
  clearErrors: UseFormClearErrors<RegistrationFormFieldProps>;
  name?: keyof RegistrationFormFieldProps;
  label?: string;
}

export const RegisterPasswordField: React.FC<RegisterPasswordFieldProps> = ({
  control,
  setValue,
  clearErrors,
  name = "password",
  ...props
}) => {
  const {
    handleFocus,
    hintCardRef,
    showPasswordHint,
    generatedPassword,
    handleOnChange,
    handleRefreshPassword,
    handleGeneratedPasswordClick,
    containSpecialChar,
    containLowerCase,
    containUpperCase,
    containNumber,
    upto8Char,
    setShowPasswordHint,
  } = useRegisterPassword({ setValue, clearErrors, name });

  const renderCheck = (status: boolean) => {
    return status ? <CircleCheckIcon className="h-5 w-5" /> : <CircleIcon />;
  };

  return (
    <Box className="relative flex flex-col gap-y-4">
      <Box ref={hintCardRef} className="flex-1">
        <BDTextField
          name="password"
          control={control}
          type="password"
          onFocus={handleFocus}
          className="rounded-full text-sm"
          onChange={handleOnChange}
          placeholder="Enter password"
          {...props}
        />
        {showPasswordHint && (
          <Box className="absolute z-10 w-full translate-y-2">
            <Controller
              name={name}
              control={control}
              render={({ field: { value } }) => (
                <Box className="bg-white">
                  <Box className="flex bg-lightblueOld rounded-md items-center justify-between pl-4 pr-1 py-2 text-primary-icon border-[0.5px] border-solid border-primary-main">
                    <Typography className="text-xs flex !font-extralight">
                      Use suggested password:
                      <Tooltip title="Click to use this password suggestion">
                        <Typography
                          onClick={() => {
                            handleGeneratedPasswordClick();
                            setShowPasswordHint(false);
                          }}
                          className="cursor-pointer !font-semibold text-sm  pl-2"
                        >
                          {generatedPassword}
                        </Typography>
                      </Tooltip>
                    </Typography>
                    <Box className="flex gap-x-2 items-center !mr-3">
                      <IconButton className="!p-0" onClick={handleRefreshPassword}>
                        <ReloadIcon className="h-3 w-3" />
                      </IconButton>
                      <IconButton className="!p-0" onClick={() => setShowPasswordHint(false)}>
                        <CloseIcon className="h-3 w-3" />
                      </IconButton>
                    </Box>
                  </Box>
                  <Box className="mt-1 bg-lightblueOld rounded-md px-4 text-primary-icon border-primary-main border-[0.5px] border-solid">
                    <Box className=" py-4">
                      <Typography className="text-sm !font-extralight">
                        Your password must...
                      </Typography>
                    </Box>
                    <Box className=" flex flex-col gap-5 pb-6">
                      <Box className="flex items-center">
                        {renderCheck(containLowerCase(value))}
                        <Typography className="pl-3 text-xs">
                          Include a Lowercase letter
                        </Typography>
                      </Box>
                      <Box className="flex items-center">
                        {renderCheck(containUpperCase(value))}
                        <Typography className="pl-3 text-xs">
                          Include a Uppercase letter
                        </Typography>
                      </Box>
                      <Box className="flex items-center">
                        {renderCheck(containNumber(value))}
                        <Typography className="pl-3 text-xs">
                          Include a Number (0 - 9)
                        </Typography>
                      </Box>
                      <Box className="flex items-center">
                        {renderCheck(containSpecialChar(value))}
                        <Typography className="pl-3 text-xs">
                          A Special Character (&%$#@!)
                        </Typography>
                      </Box>
                      <Box className="flex items-center">
                        {renderCheck(upto8Char(value))}
                        <Typography className="pl-3 text-xs">
                          Be at least 8 characters
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )}
            />
          </Box>
        )}
      </Box>
      <Box className="flex-1">
        <BDTextField
          name="confirmPassword"
          control={control}
          type="password"
          className="rounded-full text-sm"
          placeholder="Confirm password"
        />
      </Box>
    </Box>
  );
};

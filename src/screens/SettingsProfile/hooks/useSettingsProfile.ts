/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from '@/components/PFTextField/pfTextField';
import { CountryProps } from '@/screens/ProfileSetup';
import React, { useState } from 'react';
import countries from "@/assets/json/countryCodes.json";


const useSettingsProfile = () => {
      const [selectedCountry, setSelectedCountry] = useState<CountryProps>({
    name: `${countries[0].dial}} `,
    value: countries[0].code,
  });

      const alignDialog: { vertical: "top"; horizontal: "center" } = {
    vertical: "top",
    horizontal: "center",
  };

  const offset: any = {
    horizontal: 100,
    vertical: -50,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "w-[80px] !border-0 text-xs !border-b-0",
    inputClasses: "!border-b-0",
    variant: "standard",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedCountry({ name: option.name, value: option.value });
  };
  return {
    alignDialog, offset, onSelect, textFieldProps, selectedCountry,
  }
}

export default useSettingsProfile
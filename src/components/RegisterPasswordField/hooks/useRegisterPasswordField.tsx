import { RegistrationFormFieldProps } from "@/screens/Register/register.constant";
import { generatePassword } from "@/utils/helpers";
import { useEffect, useRef, useState } from "react";
import { UseFormClearErrors, UseFormSetValue } from "react-hook-form";

export const useRegisterPassword = (arg: {
  setValue: UseFormSetValue<RegistrationFormFieldProps>;
  clearErrors: UseFormClearErrors<RegistrationFormFieldProps>;
  name: keyof RegistrationFormFieldProps;
}) => {
  const { setValue, clearErrors, name } = arg;
  const hintCardRef = useRef<HTMLDivElement | null>(null);
  const [showPasswordHint, setShowPasswordHint] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState(
    generatePassword()
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        hintCardRef.current &&
        !hintCardRef.current.contains(event.target as Node)
      ) {
        setShowPasswordHint(false);
      }
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [hintCardRef]);

  const handleRefreshPassword = () => setGeneratedPassword(generatePassword());
  const handleFocus = () => setShowPasswordHint(true);

  const handleGeneratedPasswordClick = () => {
    setValue(name, generatedPassword);
    clearErrors(name);
  };

  const handleCancelModal = () => {
    setShowPasswordHint(false);
  };

  const handleOnChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = event.target || {};
    const passContainSpecialChar = containSpecialChar(value);
    const passContainLowerCase = containLowerCase(value);
    const passContainUpperCase = containUpperCase(value);
    const passContainNumber = containNumber(value);
    const passUpto8Char = upto8Char(value);

    if (
      passContainSpecialChar &&
      passContainLowerCase &&
      passContainUpperCase &&
      passContainNumber &&
      passUpto8Char
    ) {
      handleCancelModal();
    }
  };

  const upto8Char = (value?: string | null) => (value?.length || 0) >= 8;
  const containNumber = (value?: string | null) => /\d/.test(value || "");
  const containLowerCase = (value?: string | null) => /[a-z]/.test(value || "");
  const containUpperCase = (value?: string | null) => /[A-Z]/.test(value || "");
  const containSpecialChar = (value?: string | null) =>
    /[$&+,:;=?@#|'<>.^*()%!-]/.test(value || "");

  return {
    handleFocus,
    hintCardRef,
    showPasswordHint,
    generatedPassword,
    handleOnChange,
    setGeneratedPassword,
    handleRefreshPassword,
    handleCancelModal,
    handleGeneratedPasswordClick,
    containSpecialChar,
    containLowerCase,
    containUpperCase,
    containNumber,
    upto8Char,
    setShowPasswordHint,
  };
};

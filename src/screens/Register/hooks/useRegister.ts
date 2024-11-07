/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useFormValidator } from "@/utils/useFormValidator";
import {
  initialValue,
  validationSchema,
  RegistrationFormFieldProps,
} from "../register.constant";
import { usePush } from "@/utils/usePush";
// import { register } from "@/service/admin.auth.service";
import { AuthRoutes } from "@/routes/auth.routes";

const useRegister = () => {
  const { handleNavigation } = usePush();
  const formInstance = useFormValidator<RegistrationFormFieldProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });
  //   const { getValues, setError, setValue } = formInstance;

//   const onSubmit = async (values: RegistrationFormFieldProps) => {
  const onSubmit = async () => {
    // const { email, password } = values;
    try {
      //   const response = await register({ email, password });
      //   console.log(response);
      handleNavigation(AuthRoutes.verifyEmail);
    } catch (error: any) {
      console.log(error);
    }
  };

  return {
    formInstance,
    handleNavigation,
    onSubmit,
  };
};

export default useRegister;

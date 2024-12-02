/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/slice/user.slice";
import { useState } from "react";
import { useFormValidator } from "@/utils/useFormValidator";
import {
  initialValue,
  validationSchema,
  LoginFieldProps,
} from "../login.constant";
import { usePush } from "@/utils/usePush";
import { login } from "@/service/admin.auth.service";
import { setRole, setToken, setUser, setUserSession } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useToast } from "@/utils/useToast";

const useLoginPage = () => {
  const { successToast, errorToast } = useToast();
  const { handleNavigation } = usePush();
  const reduxDispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const formInstance = useFormValidator<LoginFieldProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: LoginFieldProps) => {
    const { email, password } = values;
    setIsLoading(true);
    try {
      const { data: response } = await login({ email, password });

      const {
        first_name,
        last_name,
        phone_no,
        email: responseEmail,
        address,
        allowEmailNotification,
        allowPushNotification,
        isActive,
        isEmailVerified,
        orderPausedTill,
        token,
        ownedBusiness,
      } = response;

      const userData = {
        first_name,
        last_name,
        phone_no,
        email: responseEmail,
        address,
        allowEmailNotification,
        allowPushNotification,
        isActive,
        isEmailVerified,
        orderPausedTill,
      };

      if (ownedBusiness){
        setRole("admin");
      } else {
        setRole("employee");

      }
      await setToken(token);
      await setUserSession(token, userData);
      await setUser(userData);
      reduxDispatch(setUserData(userData));
      successToast("Login Successful!");
      handleNavigation(DashboardRoutes.root);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  return {
    formInstance,
    handleNavigation,
    onSubmit,
    isLoading,
  };
};

export default useLoginPage;

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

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
import useUser from "@/utils/useUser";
import { useSearchParams } from "next/navigation";
import { AuthRoutes } from "@/routes/auth.routes";

const useLoginPage = () => {
  const { successToast, errorToast } = useToast();
  const { handleNavigation } = usePush();
  const { setReduxUserBusiness, setReduxUser } = useUser();
  const searchParams = useSearchParams();
  const role = searchParams.get("role");
  const redirect = searchParams.get("redirect");

  const isEmployee = role === "employee";

  const [isLoading, setIsLoading] = useState(false);

  const formInstance = useFormValidator<LoginFieldProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });

  const handleAdminRedirect = (data: any) => {
    const {
      preferred_budget,
      member_percentage,
      management_percentage,
      delivery_frequency,
      delivery_window,
    } = data;
    if (!preferred_budget) {
      handleNavigation(AuthRoutes.subscription);
    } else if (!member_percentage || !management_percentage) {
      handleNavigation(AuthRoutes.paymentType);
    } else if (!delivery_frequency?.length || !delivery_window?.length) {
      handleNavigation(AuthRoutes.deliveryDetails);
    }
  };

  const onSubmit = async (values: LoginFieldProps) => {
    const { email, password } = values;
    setIsLoading(true);
    try {
      const { data: response } = await login({ email, password });

      const { ownedBusiness, joinedBusiness, token, ...rest } = response;

      if (ownedBusiness && !!ownedBusiness.id) {
        setRole("admin");
      } else {
        setRole("employee");
      }
      await setToken(token);
      await setUserSession(token, rest);
      await setUser(rest);
      await setReduxUser(rest);
      await setReduxUserBusiness(ownedBusiness || joinedBusiness);
      successToast("Login Successful!");
      handleAdminRedirect(ownedBusiness);
      if (!rest.first_name && ownedBusiness && !!ownedBusiness.id) {
        handleNavigation(AuthRoutes.profileSetup);
      }
      if (!rest.first_name) {
        handleNavigation(DashboardRoutes.settings);
      }
      if (redirect) {
        handleNavigation(atob(redirect));
      } else {
        handleNavigation(DashboardRoutes.root);
      }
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
    isEmployee,
  };
};

export default useLoginPage;

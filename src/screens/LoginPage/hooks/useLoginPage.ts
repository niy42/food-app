/* eslint-disable @typescript-eslint/no-unused-vars */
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
import { login, socialLogin } from "@/service/admin.auth.service";
import { setRole, setToken, setUser, setUserSession } from "@/utils/utils";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useToast } from "@/utils/useToast";
import useUser from "@/utils/useUser";
import { useSearchParams } from "next/navigation";
import { AuthRoutes } from "@/routes/auth.routes";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { googleAuth } from "@/utils/firebase.config";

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
      bd_vendor_id
    } = data;

    if(bd_vendor_id){
      setIsLoading(false)
      return errorToast("Account does not exist")
    }
    successToast("Login Successful!");
       if (!member_percentage && !management_percentage) {
      return handleNavigation(AuthRoutes.paymentType);
    } else {
      return handleNavigation(DashboardRoutes.menu);
    }
    // else if (!delivery_frequency?.length && !delivery_window?.length) {
    //   return handleNavigation(AuthRoutes.deliveryDetails);
    // }
  };

  const onSubmit = async (values: LoginFieldProps) => {
    const { email, password } = values;
    setIsLoading(true);
    try {
      const { data: response } = await login({ email, password, isVendor: false });

      const { ownedBusiness, joinedBusiness, token, ...rest } = response;

      if (ownedBusiness && !!ownedBusiness?.id) {
        setRole("admin");
      } else {
        setRole("employee");
      }
      await setToken(token);
      await setUserSession(token, rest);
      await setUser(rest);
      await setReduxUser(rest);
      await setReduxUserBusiness(ownedBusiness || joinedBusiness);
      if (ownedBusiness) {
       return handleAdminRedirect(ownedBusiness);
      }
      successToast("Login Successful!");
      if (!rest?.first_name && !joinedBusiness) {
        return handleNavigation(AuthRoutes.profileSetup);
      }
      if (!rest?.first_name) {
        return handleNavigation(DashboardRoutes.settingProfile);
      }
      if (redirect) {
        return handleNavigation(atob(redirect));
      } else {
        return handleNavigation(DashboardRoutes.menu);
      }
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(googleAuth, provider);
      const idToken = await result?.user?.getIdToken();

      const { data: response } = await socialLogin({
        idToken: idToken,
        type: "google",
      });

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

      if (ownedBusiness) {
        return handleAdminRedirect(ownedBusiness);
      }
      successToast("Successfully logged in with Google! 🎉");
      if (!rest.first_name && !joinedBusiness) {
        return handleNavigation(AuthRoutes.profileSetup);
      }
      if (!rest.first_name) {
        return handleNavigation(DashboardRoutes.settings);
      }
      if (redirect) {
        return handleNavigation(atob(redirect));
      } else {
        return handleNavigation(DashboardRoutes.menu);
      }

    } catch {
      errorToast("Unable to complete your Google sign in");
    }
  };

  return {
    formInstance,
    handleNavigation,
    onSubmit,
    isLoading,
    isEmployee,
    handleGoogleLogin,
  };
};

export default useLoginPage;

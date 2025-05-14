/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useFormValidator } from "@/utils/useFormValidator";
import {
  initialValue,
  validationSchema,
  RegistrationFormFieldProps,
} from "../register.constant";
import { usePush } from "@/utils/usePush";
import { register } from "@/service/admin.auth.service";
import { AuthRoutes } from "@/routes/auth.routes";
import {
  appendQueryParams,
  setToken,
  setUser,
  setUserSession,
} from "@/utils/utils";
import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/slice/user.slice";
import { useEffect, useState } from "react";
import { useToast } from "@/utils/useToast";
import { useSearchParams } from "next/navigation";
// import {
//   GoogleAuthProvider,
//   OAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";
// import { googleAuth } from "@/utils/firebase.config";

const useRegister = () => {
  const { handleNavigation } = usePush();
  const { successToast, errorToast } = useToast();
  const reduxDispatch = useDispatch();

  const searchParams = useSearchParams();
  const role = searchParams.get("role");
  const invitedEmail = atob(searchParams.get("email") || "");
  const inviteToken = atob(searchParams.get("inviteToken") || "");

  console.log(role);

  const [isLoading, setIsLoading] = useState(false);

  const formInstance = useFormValidator<RegistrationFormFieldProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });
  const { setValue } = formInstance;

  const onSubmit = async (values: RegistrationFormFieldProps) => {
    const { email, password } = values;
    const reqData: any = { email, password };
    if (role && role === "employee") {
      reqData.inviteToken = inviteToken;
    }

    setIsLoading(true);
    try {
      const { data: response } = await register(reqData);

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

      await setToken(token);
      await setUserSession(token, userData);
      await setUser(userData);
      reduxDispatch(setUserData(userData));

      const link = appendQueryParams(AuthRoutes.verifyEmail, {
        email: response?.email,
        role,
      });
      successToast("Registration Successful! OTP has been sent to your mail");
      handleNavigation(link);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  // const handleGoogleLogin = async () => {
  //   try {
  //     // const provider = new GoogleAuthProvider();
  //     // const result = await signInWithPopup(googleAuth, provider);
  //     // const idToken = await result.user.getIdToken();

  //     // const response = await socialAuthenticationMutate({
  //     //   idToken,
  //     //   type: "GOOGLE",
  //     //   ...(referralCode && { referralCode }),
  //     // });

  //     // onSuccessfulLogin(response as LoginResponseProps);
  //     // reduxDispatch(setKeepMeLoggedIn(keepMeLoggedIn));

  //     successToast("Successfully logged in with Google! 🎉");
  //   } catch {
  //     errorToast("Unable to complete your Google sign in");
  //   }
  // };

  useEffect(() => {
    if (invitedEmail) setValue("email", invitedEmail);
  }, []);

  return {
    formInstance,
    handleNavigation,
    onSubmit,
    isLoading,
    role,
    invitedEmail,
    //handleGoogleLogin,
  };
};

export default useRegister;

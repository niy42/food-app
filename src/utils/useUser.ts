/* eslint-disable @typescript-eslint/no-explicit-any */
import { useDispatch, useSelector } from "react-redux";
import { StateProps } from "./interfaces";
import {
  setUserData,
  UserBusiness,
  setUserBusiness,
  resetUserData,
} from "@/redux/slice/user.slice";
import { getUserProfile } from "@/service/user.profile.service";
import { useCallback, useEffect } from "react";
import { getRole } from "./utils";

export interface NewUserProps {
  first_name?: string;
  last_name?: string;
  phone_no?: string;
  email?: string;
  address?: string;
  avatarUrl?: string;
  allowEmailNotification?: boolean;
  allowPushNotification?: boolean;
  isActive?: boolean;
  isEmailVerified?: boolean;
  orderPausedTill?: boolean;
}

const useUser = () => {
  const { user, business } = useSelector((state: StateProps) => state.user);
  const reduxDispatch = useDispatch();

  const setReduxUser = useCallback(
    (newUserData: NewUserProps) => {
      reduxDispatch(
        setUserData({
          ...user,
          ...newUserData,
        })
      );
    },
    [setUserData, reduxDispatch, user]
  );

  const setReduxUserBusiness = useCallback(
    (newBusinessData: UserBusiness) => {
      reduxDispatch(
        setUserBusiness({
          ...business,
          ...newBusinessData,
        })
      );
    },
    [setUserBusiness, business, reduxDispatch]
  );

  const handleFetchUser = useCallback(async () => {
    try {
      const { data } = await getUserProfile();
      const { ownedBusiness, ...rest } = data;
      setReduxUser(rest);
      setReduxUserBusiness(ownedBusiness);
    } catch (error: any) {
      console.log(error);
    }
  }, [setReduxUser, setReduxUserBusiness]);

  const resetUserReduxData = () => {
    reduxDispatch(resetUserData());
  };

  const isAdmin = getRole() === "admin";

  const isEmployee = getRole() === "employee";

  useEffect(() => {
    if (!user?.first_name) {
      handleFetchUser();
    }
  }, [handleFetchUser, user?.first_name]);

  return {
    user,
    business,
    setReduxUser,
    setReduxUserBusiness,
    isAdmin,
    isEmployee,
    resetUserReduxData,
    handleFetchUser,
  };
};

export default useUser;

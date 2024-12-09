/* eslint-disable @typescript-eslint/no-explicit-any */
import { useDispatch, useSelector } from "react-redux";
import { StateProps } from "./interfaces";
import {
  setUserData,
  UserBusiness,
  setUserBusiness,
  UserPantry,
  setUserPantry,
  resetUserData,
} from "@/redux/slice/user.slice";
import { getUserProfile } from "@/service/user.profile.service";
import { useEffect } from "react";
import { getRole } from "./utils";
import { getBusinessPantry } from "@/service/business.service";

export interface NewUserProps {
  first_name?: string;
  last_name?: string;
  phone_no?: string;
  email?: string;
  address?: string;
  imageUrl?: string;

  allowEmailNotification?: boolean;
  allowPushNotification?: boolean;
  isActive?: boolean;
  isEmailVerified?: boolean;
  orderPausedTill?: boolean;
}

const useUser = () => {
  const { user: userData } = useSelector((state: StateProps) => state);
  const { user, business, pantry } = userData;
  const reduxDispatch = useDispatch();

  const setReduxUser = (newUserData: NewUserProps) => {
    reduxDispatch(
      setUserData({
        ...user,
        ...newUserData,
      })
    );
  };

  const setReduxUserBusiness = (newBusinessData: UserBusiness) => {
    reduxDispatch(
      setUserBusiness({
        ...business,
        ...newBusinessData,
      })
    );
  };

  const setReduxUserPantry = (newPantryData: UserPantry[]) => {
    reduxDispatch(setUserPantry([...(pantry || []), ...newPantryData]));
  };

  const fetchBusinessPantry = async () => {
    try {
      const { data } = await getBusinessPantry();
      setReduxUserPantry(data as UserPantry[]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchUser = async () => {
    try {
      const { data } = await getUserProfile();
      const { ownedBusiness, ...rest } = data;
      setReduxUser(rest);
      setReduxUserBusiness(ownedBusiness);
    } catch (error: any) {
      console.log(error);
    }
  };

  const resetUserReduxData = () => {
    reduxDispatch(resetUserData());
  };

  const isAdmin = getRole() === "admin";

  const isEmployee = getRole() === "employee";

  useEffect(() => {
    if (!user?.first_name) {
      handleFetchUser();
    }
    console.log(pantry)

    if (!pantry) {
      fetchBusinessPantry();
    }
  }, []);

  return {
    user,
    business,
    setReduxUser,
    setReduxUserBusiness,
    isAdmin,
    isEmployee,
    setReduxUserPantry,
    resetUserReduxData,
    pantry,
    fetchBusinessPantry,
  };
};

export default useUser;

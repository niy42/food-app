import { useDispatch, useSelector } from "react-redux";
import { StateProps } from "./interfaces";
import {
  setUserData,
  UserBusiness,
  setUserBusiness,
} from "@/redux/slice/user.slice";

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
  const { user, business } = userData;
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
  return {
    user,
    setReduxUser,
    setReduxUserBusiness,
  };
};

export default useUser;

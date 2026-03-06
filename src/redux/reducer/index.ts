import { combineReducers } from "redux";
import userReducer from "../slice/user.slice";
import toastReducer from "../slice/toast.slice";
import deliveryReducer from "../slice/delivery.slice";
import dashboardData from "../slice/dashboardData.slice";

const rootReducer = combineReducers({
  user: userReducer,
  toast: toastReducer,
  delivery: deliveryReducer,
  dashboardData: dashboardData,
});

export default rootReducer;

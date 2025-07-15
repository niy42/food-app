import { combineReducers } from "redux";
import userReducer from "../slice/user.slice";
import toastReducer from "../slice/toast.slice";
import deliveryReducer from "../slice/delivery.slice";
import dashboardCount from "../slice/dashboardCounts.slice";

const rootReducer = combineReducers({
  user: userReducer,
  toast: toastReducer,
  delivery: deliveryReducer,
  dashboardCount: dashboardCount,
});

export default rootReducer;

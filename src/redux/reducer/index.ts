import { combineReducers } from "redux";
import userReducer from "../slice/user.slice";

const rootReducer = combineReducers({
  user: userReducer,
});

export default rootReducer;

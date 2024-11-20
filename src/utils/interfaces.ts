import { ToastProps } from "@/redux/slice/toast.slice";
import { UserStateProps } from "@/redux/slice/user.slice";

export interface DateProps {
  startDate?: string;
  endDate?: string;
}

export type GetModalHeightParam = {
  count: number;
  offset: number;
  itemHeight: number;
  maxHeight?: `${number}${"px" | "vh"}`;
};
export type DropdownValue = object | string | number | boolean | null;

export interface DropdownOption<T extends DropdownValue = DropdownValue> {
  value: T;
  name: Exclude<DropdownValue, object>;
  component?: React.ReactNode;
  endIcon?: React.ReactNode;
  preventSelect?: boolean;
}

export type DropdownOptionProps<T extends DropdownValue = DropdownValue> =
  | string[]
  | number[]
  | DropdownOption<T>[];

  export interface StateProps {
    user: UserStateProps;
    toast: ToastProps;
  }
  

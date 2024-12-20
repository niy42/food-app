import { Control, Controller, FieldError } from "react-hook-form";
import { DropdownProps, DropdownValue, PFDropdown } from "../PFDropdown";

interface DropdownError {
  name?: FieldError;
  value?: FieldError;
}

interface BDDropdownProps<T extends DropdownValue = DropdownValue>
  extends DropdownProps<T> {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
}

export const BDDropdown = <T extends DropdownValue = DropdownValue>({
  textFieldProps,
  control,
  name,
  ...props
}: BDDropdownProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <PFDropdown<T>
          {...props}
          value={value}
          onSelect={onChange}
          textFieldProps={{
            ...textFieldProps,
            errorText:
              error?.message ||
              (error as DropdownError)?.name?.message ||
              (error as DropdownError)?.value?.message,
          }}
        />
      )}
    />
  );
};

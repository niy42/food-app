import * as Yup from "yup";

export interface RegistrationFormFieldProps {
  email: string;
  password: string;
  confirmPassword: string;
}

export const initialValue = {
  email: "",
  password: "",
  confirmPassword: "",
};

export const validationSchema = Yup.object().shape({
  email: Yup.string()
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Input a valid email address"
    )
    .required("Email is required"),

  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_:+])[A-Za-z\d!@#$%^&*()_:+]{8,}$/,
      "Password must contain at least one lowercase, one uppercase, one number, one special character, and be at least 8 characters long"
    )
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

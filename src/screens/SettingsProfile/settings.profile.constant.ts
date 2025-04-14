import * as Yup from "yup";

export interface UpdateProfileProps {
  business_name?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_no?: string;
  logo_url?: string;
  address?: string;
}

export const initialValue = {
  business_name: "",
  first_name: "",
  last_name: "",
  email: "",
  phone_no: "",
  logo_url: "",
  address: "",
};

export const validationSchema = Yup.object().shape({
  business_name: Yup.string(),
  first_name: Yup.string(),
  last_name: Yup.string(),
  logo_url: Yup.string(),
  phone_no: Yup.string(),
  address: Yup.string(),
  email: Yup.string().matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Input a valid email address"
  ),
});

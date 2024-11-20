import * as Yup from "yup";

export interface ProfileFieldProps {
  first_name: string;
  last_name: string;
  business_name: string;
  phone_no: string;
}

export const initialValue = {
  first_name: "",
  last_name: "",
  business_name: "",
  phone_no: "",
};

export const validationSchema = Yup.object().shape({
  first_name: Yup.string(),

  last_name: Yup.string(),
  phone_no: Yup.string(),

  business_name: Yup.string().required("Business Name is required"),
});

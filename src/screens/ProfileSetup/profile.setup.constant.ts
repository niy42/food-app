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
  first_name: Yup.string().required("First Name is required"),

  last_name: Yup.string().required("Last Name is required"),
  phone_no: Yup.string(),

  business_name: Yup.string().required("Company Name is required"),
});

export const rolesValidationSchema = Yup.object().shape({
  first_name: Yup.string(),
  last_name: Yup.string(),
  phone_no: Yup.string(),
});

export const ROLE_OPTIONS = [
  {
    value: "Product manager",
    name: "Product manager",
  },
  {
    value: "Frontend engineer",
    name: "Frontend engineer",
  },
  {
    value: "Backend engineer",
    name: "Backend engineer",
  },
  {
    value: "DevOps engineer",
    name: "DevOps engineer",
  },
  {
    value: "Desk Operator",
    name: "Desk Operator",
  },
];

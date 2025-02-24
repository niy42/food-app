/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useFormValidator } from "@/utils/useFormValidator";
import {
  // initialValue,
  // validationSchema,
  InviteTeamFieldProps,
} from "../team.constant";
import { inviteMembers } from "@/service/team.service";
import { useToast } from "@/utils/useToast";

const useInviteTeamModal = ({ handleClose }: { handleClose: () => void }) => {
  const formInstance = useFormValidator<InviteTeamFieldProps>({
    // validationSchema,
    // defaultValues: [initialValue],
    reValidateMode: "onChange",
  });
  const { successToast, errorToast } = useToast();
  const [fields, setFields] = useState([""]);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedValues, setSelectedValues] = useState<{
    [key: string]: string;
  }>({});

  const addItem = () => {
    setFields((prevFields) => [...prevFields, ""]);
  };

  const deleteItem = (id: number) => {
    setFields(fields.filter((_, index) => index !== id));
    setSelectedValues((prevState) => {
      const { [id]: _, ...rest } = prevState;
      return rest;
    });
  };

  const selectedDefaultValueArray = [
    "Product Manager",
    "Frontend Engineer",
    "Backend Engineer",
    "DevOps Engineer",
    "Desk Operator",
    "Marketing Operations",
    "Others",
  ];

  const onSubmit = async (values: any) => {
    console.log(values);
    const invitees = Object.values(values).map((item: any) => ({
      ...item,
    }));
    setIsLoading(true);
    try {
      await inviteMembers({ invitees });
      successToast("Team Members Invited!");
      handleClose();
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  return {
    formInstance,
    onSubmit,
    fields,
    isLoading,
    selectedValues,
    setSelectedValues,
    addItem,
    deleteItem,
    selectedDefaultValueArray,
  };
};

export default useInviteTeamModal;

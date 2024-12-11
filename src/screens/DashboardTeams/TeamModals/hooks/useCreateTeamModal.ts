/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import usePaymentType from "@/screens/PaymentType/hooks/usePaymentType";
import {
  createTeamGroup,
  FetchTeamMembers,
  TeamGroup,
} from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { useEffect, useState } from "react";

const useCreateTeamModal = () => {
  const { errorToast, successToast } = useToast();
  const [groupName, setGroupName] = useState<any>("");
  const [isGroupLoading, setIsGroupLoading] = useState<boolean>(false);
  const [teamMembers, setTeamMembers] = useState<any>(null);
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<any>(null);
  const {
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
  } = usePaymentType();

  const handleFetchTeamMembers = async () => {
    try {
      const { data } = await FetchTeamMembers();
      setTeamMembers(data.filter((item: any) => item?.accepted));
    } catch (error) {
      console.log(error);
    }
  };

  const createGroup = async () => {
    if (groupName === "") {
      return errorToast("Enter Group name");
    }
    if (selectedTeamMembers < 1) {
      return errorToast("Enter a Team member");
    }
    setIsGroupLoading(true);
    try {
      const reqData: TeamGroup = {
        name: groupName,
        teamMemberIds: selectedTeamMembers.map((item: any) => item.id),
        management_percentage:
          selectedSubValue === 0
            ? +firstValue
            : selectedSubValue === 1
            ? 100
            : 0,
        member_percentage:
          selectedSubValue === 0
            ? +secondValue
            : selectedSubValue === 1
            ? 0
            : 100,
      };
      const { data } = await createTeamGroup(reqData);
      successToast("Group created successfully!");
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsGroupLoading(false);
  };

  useEffect(() => {
    if (!teamMembers) {
      handleFetchTeamMembers();
    }
  }, []);

  return {
    teamMembers,
    selectedTeamMembers,
    setSelectedTeamMembers,
    groupName,
    setGroupName,
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    createGroup,
    isGroupLoading,
  };
};

export default useCreateTeamModal;

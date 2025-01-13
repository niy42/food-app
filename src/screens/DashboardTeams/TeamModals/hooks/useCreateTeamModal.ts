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

const useCreateTeamModal = ({
  handleClose,
  handleFetchTeamGroup,
}: {
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
}) => {
  const { errorToast, successToast } = useToast();
  const [groupName, setGroupName] = useState<any>("");
  const [isGroupLoading, setIsGroupLoading] = useState<boolean>(false);
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<any>(null);
  const {
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
  } = usePaymentType();

  const createGroup = async () => {
    if (groupName === "") {
      return errorToast("Enter Group name");
    }
    setIsGroupLoading(true);
    try {
      const reqData: TeamGroup = {
        name: groupName,
        teamMemberIds: !!selectedTeamMembers?.length
          ? selectedTeamMembers.map((item: any) => item.id)
          : [],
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
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsGroupLoading(false);
  };

  return {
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

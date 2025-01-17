/* eslint-disable @typescript-eslint/no-explicit-any */
import { addMemberToGroup } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { useState } from "react";

const useMoveTeamMember = ({
  groups,
  member,
  handleClose,
  handleFetchTeamGroup,
}: {
  groups: any;
  member: any;
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
}) => {
  const { successToast, errorToast } = useToast();
  const [selectedGroup, setSelectedGroup] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const groupsOptions = groups.map((item: any) => ({
    name: item.groupName,
    value: item.id,
  }));

  const handleGroupSelect = (option: any, value: any) => {
    console.log(option, value);
    setSelectedGroup(option);
  };

  const handleMoveToAnotherGroup = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        groupId: selectedGroup || 0,
        teamMemberIds: [member.id],
      };
      const { data } = await addMemberToGroup(reqData);
      console.log(data);
      successToast("Member moved successfully");
      await handleFetchTeamGroup();
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    handleClose();
    setIsLoading(false);
  };
  return {
    groupsOptions,
    handleGroupSelect,
    isLoading,
    handleMoveToAnotherGroup,
  };
};

export default useMoveTeamMember;

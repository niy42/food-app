/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { menuItemSubData } from "@/screens/PaymentType";
import {
  createTeamGroup,
  TeamGroup,
  UpdateTeamGroup,
  updateTeamGroup,
} from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { useEffect, useState } from "react";

const useCreateTeamModal = ({
  handleClose,
  handleFetchTeamGroup,
  selectedGroup,
}: {
  handleClose: () => void;
  handleFetchTeamGroup: () => void;
  selectedGroup?: any;
  teamMembers: any;
}) => {
  const { errorToast, successToast } = useToast();
  const [groupName, setGroupName] = useState<any>("");
  const [isGroupLoading, setIsGroupLoading] = useState<boolean>(false);
  const [selectedSubValue, setSelectedSubValue] = useState<number>(0);
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<any | []>([]);
  const [removeInputField, setRemoveInputField] = useState(false);
  const [selectedMenuItemSubDataId, setSelectedMenuItemSubDataId] = useState<
    number | null
  >(0);
  const [selectedItem, setSelectedItem] = useState(
    menuItemSubData.find((item) => item.id === selectedMenuItemSubDataId)
  );

  const handleSoloPercentage = (id: number) => {
    setSelectedSubValue(id);
    setFirstValue(id === 1 ? 100 : 0);
    setSecondValue(id === 2 ? 100 : 0);
  };

  const [firstValue, setFirstValue] = useState<number | "">("");
  const [secondValue, setSecondValue] = useState<number | "">("");

  const createGroup = async () => {
    if (groupName === "") {
      return errorToast("Enter Group name");
    }

    if (!removeInputField || !selectedTeamMembers?.length)
      return errorToast("Add atleast one member");

    setIsGroupLoading(true);
    try {
      const reqData: TeamGroup | UpdateTeamGroup = {
        name: groupName,
        teamMemberIds: !!selectedTeamMembers?.length
          ? selectedTeamMembers.map((item: any) => item.id)
          : [],
        management_percentage: +firstValue,
        member_percentage: +secondValue,
      };

      if (selectedGroup) {
        reqData.groupId = selectedGroup.id || 0;
        console.log("Updating team group with data:", reqData);
        const response = await updateTeamGroup(reqData as UpdateTeamGroup);
        console.log("updateTeamGroup response:", response);
      } else {
        console.log("Creating new team group with data:", reqData);
        await createTeamGroup(reqData as TeamGroup);
      }
      successToast("Group created successfully!");
      await handleFetchTeamGroup();
      handleClose();
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsGroupLoading(false);
  };

  useEffect(() => {
    if (selectedGroup) {
      const subDataIndex =
        selectedGroup?.management_percentage === "100" ||
        selectedGroup?.member_percentage === "100"
          ? 2
          : 1;
      setGroupName(selectedGroup?.groupName);
      setRemoveInputField(true);
      setSelectedTeamMembers(selectedGroup?.members);
      setSelectedMenuItemSubDataId(subDataIndex);
      setSelectedItem(menuItemSubData.find((item) => item.id === subDataIndex));
      setFirstValue(selectedGroup?.management_percentage);
      setSecondValue(selectedGroup?.member_percentage);
      setSelectedSubValue(
        selectedGroup?.management_percentage === "100" ? 1 : 2
      );
    }
  }, [selectedGroup]);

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
    removeInputField,
    setRemoveInputField,
    setSelectedMenuItemSubDataId,
    selectedMenuItemSubDataId,
    selectedItem,
    setSelectedItem,
  };
};

export default useCreateTeamModal;

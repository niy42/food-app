/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import { paymentSettings } from "@/service/payment.service";
import {
  FetchTeamMembers,
  getTeamGroups,
  updateTeamGroup,
} from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import useUser from "@/utils/useUser";
import { useCallback, useEffect, useState } from "react";

export interface GroupProps {
  name: string;
  member_percentage: number;
  management_percentage: number;
  groupId: number;
}

interface Invitee {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

interface TeamMember {
  id: number;
  email: string;
  token: string;
  accepted: boolean;
  invitee?: Invitee;
  role?: string;
}

interface GroupMember {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  isActive: boolean;
  orderPausedTill: string | null;
  role: { name: string };
  avatarUrl?: string;
  unverified?: boolean;
}

interface GroupItem {
  id: number;
  name: string;
  management_percentage: number;
  member_percentage: number;
  members: GroupMember[];
}

export interface Group {
  groupName: string;
  isChecked: boolean;
  id: number;
  management_percentage: number;
  member_percentage: number;
  members: {
    isChecked: boolean;
    name: string;
    status: string;
    orderStatus: string;
    role: string;
    email: string;
    image?: string;
    teamMemberId: number;
    groupMemberId: number;
    unverified: boolean;
  }[];
}

const useSettingSubscription = () => {
  const { business } = useUser();
  const [selectedPlan, setSelectedPlan] = useState(options[0]);
  const { successToast, errorToast } = useToast();
  const { setReduxUserBusiness } = useUser();
  const [teamGroups, setTeamGroups] = useState<Group[] | null>(null);
  const [isGroupLoading, setIsGroupLoading] = useState(false);
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const [firstValue, setFirstValue] = useState<number | "">("");
  const [secondValue, setSecondValue] = useState<number | "">("");
  const [isSoloManagement, setIsSoloManagement] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGroupPlan, setSelectedGroupPlan] = useState<GroupProps | null>(
    null
  );
  const [groups, setGroups] = useState<GroupProps[] | null>(null);

  const openPaymentModal = () => {
    setSelectedGroupPlan(null);
    if (
      business?.member_percentage === 100 ||
      business?.management_percentage === 100
    ) {
      setSelectedValue(2);
      setFirstValue("");
      setSecondValue("");
      if (business?.member_percentage === 100) {
        setSelectedSubValue(2);
      } else {
        setSelectedSubValue(1);
      }
    } else {
      setSelectedValue(1);
      setSelectedSubValue(0);
      setFirstValue(business?.management_percentage || 0);
      setSecondValue(business?.member_percentage || 0);
    }
    setIsPaymentModalOpen(true);
  };
  const closePaymentModal = () => setIsPaymentModalOpen(false);

  const openGroupPaymentModal = async (item: GroupProps) => {
    await setSelectedGroupPlan(item);

    if (
      item?.member_percentage === 100 ||
      item?.management_percentage === 100
    ) {
      setSelectedValue(2);
      setFirstValue("");
      setSecondValue("");
      if (item?.member_percentage === 100) {
        setSelectedSubValue(2);
      } else {
        setSelectedSubValue(1);
      }
    } else {
      setSelectedValue(1);
      setSelectedSubValue(0);
      setFirstValue(item?.management_percentage || 0);
      setSecondValue(item?.member_percentage || 0);
    }
    setIsPaymentModalOpen(true);
  };

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "center",
    vertical: "bottom",
  };

  const offset = {
    vertical: 0,
    horizontal: 0,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-8",
    inputClasses: "!h-8",
    label: "Preferred budget",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 font-medium !mb-1",
    errorText:
      "Please note that your pantry would be updated when your budget is changed",
    errorTextClassName:
      "!mt-0 !sm:mt-1 text-xs !text-textColorGray500 !font-light",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
  };

  const handleSoloPercentage = (id: number) => {
    setFirstValue("");
    setSecondValue("");
    setSelectedSubValue(id);
    setIsSoloManagement(id === 1);
  };

  const handlePayment = async () => {
    if (selectedValue === 0 && selectedSubValue === 0) return;
    setIsLoading(true);
    try {
      const reqData = {
        management_percentage:
          selectedValue === 1 ? Number(firstValue) : isSoloManagement ? 100 : 0,
        member_percentage:
          selectedValue === 1
            ? Number(secondValue)
            : isSoloManagement
            ? 0
            : 100,
      };
      const { data: responseData } = await paymentSettings(reqData);
      setReduxUserBusiness(responseData);
      closePaymentModal();
      successToast("Payment Setup Successful!");
    } catch (error: any) {
      console.error(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const fetchGroups = useCallback(async () => {
    try {
      const { data } = await getTeamGroups();
      const groupArray = data?.groups || [];
      const resData = groupArray
        ?.filter((item: any) => item.name !== "Others")
        .map((item: any) => ({
          name: item.name || "",
          member_percentage: parseInt(item.member_percentage),
          management_percentage: parseInt(item.management_percentage),
          groupId: item.id,
        }));
      setGroups(resData);
    } catch (error: any) {
      console.error(error);
      errorToast(error?.message || "Failed to fetch groups");
    }
  }, [errorToast]);

  useEffect(() => {
    if (!selectedGroupPlan) {
      if (
        business?.member_percentage === 100 ||
        business?.management_percentage === 100
      ) {
        setSelectedValue(2);
        setFirstValue("");
        setSecondValue("");
        if (business?.member_percentage === 100) {
          setSelectedSubValue(2);
        } else {
          setSelectedSubValue(1);
        }
      } else {
        setSelectedSubValue(0);
        setSelectedValue(1);
        setFirstValue(business?.management_percentage || 0);
        setSecondValue(business?.member_percentage || 0);
      }
    }
    fetchGroups();
  }, [
    business?.management_percentage,
    business?.member_percentage,
    selectedGroupPlan,
  ]);

  const handleGroupPayment = async () => {
    setIsLoading(true);
    const prevGroups = groups;
    try {
      const reqData: GroupProps = {
        name: selectedGroupPlan?.name || "",
        groupId: selectedGroupPlan?.groupId || 0,
        management_percentage:
          selectedValue === 1 ? Number(firstValue) : isSoloManagement ? 100 : 0,
        member_percentage:
          selectedValue === 1
            ? Number(secondValue)
            : isSoloManagement
            ? 0
            : 100,
      };
      console.log("reqData: " + JSON.stringify(reqData, null, 2));
      const { data: updatedGroup } = await updateTeamGroup(reqData);
      console.log("reqDataUpdated: " + JSON.stringify(updatedGroup, null, 2));
      setGroups(
        (prevGroups) =>
          prevGroups?.map((group) =>
            group.groupId === reqData.groupId
              ? {
                  ...group,
                  management_percentage:
                    updatedGroup.management_percentage ||
                    reqData.management_percentage,
                  member_percentage:
                    updatedGroup.member_percentage || reqData.member_percentage,
                }
              : group
          ) || [updatedGroup]
      );
      setTeamGroups(
        (prevTeamGroups) =>
          prevTeamGroups?.map((group) =>
            group.id === reqData.groupId
              ? {
                  ...group,
                  management_percentage:
                    updatedGroup.management_percentage ||
                    reqData.management_percentage,
                  member_percentage:
                    updatedGroup.member_percentage || reqData.member_percentage,
                }
              : group
          ) || null
      );
      //await fetchGroups();
      //await handleFetchTeamGroup();
      closePaymentModal();
      console.log("Groups in HGP" + JSON.stringify(groups, null, 2));
      successToast("Update Group Successful!");
    } catch (error: any) {
      console.error("Error updating group:", error);
      setGroups(prevGroups);
      errorToast(error.message || "Failed to update group");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFetchTeamGroup = useCallback(async () => {
    setIsGroupLoading(true);
    try {
      const [groupResponse, membersResponse] = await Promise.all([
        getTeamGroups(),
        FetchTeamMembers({}),
      ]);

      const groups = Array.isArray(groupResponse.data.groups)
        ? groupResponse.data.groups
        : [];
      const unverified = Array.isArray(groupResponse.data.unverified)
        ? groupResponse.data.unverified
        : [];
      const teamMembers = Array.isArray(membersResponse.data.teamMembers)
        ? membersResponse.data.teamMembers
        : [];

      const getTeamMemberId = (email: string): number | undefined => {
        const member = teamMembers.find((m: TeamMember) => m.email === email);
        return member?.id;
      };

      const filteredUnverified = unverified.map((item: GroupMember) => ({
        ...item,
        first_name: item.email,
        last_name: "",
        unverified: true,
        orderPausedTill: true,
      }));

      const newGroup: GroupItem[] = groups.map((item: GroupItem) => ({
        ...item,
        members:
          item.name === "Others"
            ? [...item.members, ...filteredUnverified]
            : item.members,
      }));

      const updatedGroup: Group[] = newGroup?.length
        ? newGroup.map((group) => ({
            groupName: group.name,
            isChecked: false,
            id: group.id,
            management_percentage: group.management_percentage,
            member_percentage: group.member_percentage,
            members: Array.isArray(group.members)
              ? group.members.map((item: GroupMember) => {
                  const teamMemberId = getTeamMemberId(item.email);
                  return {
                    isChecked: false,
                    name:
                      `${item.first_name || ""} ${
                        item.last_name || ""
                      }`.trim() || item.email,
                    status: item.isActive ? "Active" : "Inactive",
                    orderStatus: item.orderPausedTill ? "Off" : "On",
                    role: item.role?.name || "Unknown",
                    email: item.email,
                    image: item.avatarUrl,
                    teamMemberId: teamMemberId || item.id,
                    groupMemberId: item.id,
                    unverified: !!item.unverified,
                  };
                })
              : [],
          }))
        : [];

      setTeamGroups(updatedGroup);
    } catch (error: any) {
      console.error("Error fetching team groups:", error);
      errorToast(error.message || "Failed to fetch team groups");
    }
    setIsGroupLoading(false);
  }, []);

  useEffect(() => {
    handleFetchTeamGroup();
  }, [handleFetchTeamGroup]);

  return {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business,
    selectedValue,
    setSelectedValue,
    selectedSubValue,
    setSelectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    handlePayment,
    openPaymentModal,
    closePaymentModal,
    isPaymentModalOpen,
    groups,
    openGroupPaymentModal,
    selectedGroupPlan,
    handleGroupPayment,
    isLoading,
    teamGroups,
    isGroupLoading,
  };
};

export default useSettingSubscription;

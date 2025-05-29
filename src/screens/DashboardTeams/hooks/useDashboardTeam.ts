/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, Dispatch, useCallback } from "react";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";

const useDashboardTeam = ({
  setTeamTabGroup,
}: {
  setTeamTabGroup: Dispatch<any>;
}) => {
  const [teamGroups, setTeamGroups] = useState<any>(null);
  const [teamMembers, setTeamMembers] = useState<any[] | null>(null);
  const [isCreateTeamModalOpen, setIsCreateTeamModalOpen] = useState(false);
  const [isInviteTeamModalOpen, setIsInviteTeamModalOpen] = useState(false);
  const [isGroupLoading, setIsGroupLoading] = useState(false);
  const [mobileOpenValue, setMobileOpenValue] = useState<number | null>(0);

  const toggleOpenValue = (num: number) => {
    setMobileOpenValue(num === mobileOpenValue ? null : num);
  };

  const handleFetchTeamGroup = useCallback(async () => {
    setIsGroupLoading(true);
    try {
      const { data } = await getTeamGroups();
      const { groups, unverified } = data;
      const filteredUnverified = unverified.map((item: any) => ({
        ...item,
        first_name: item.email,
        last_name: "",
        unverifed: true,
        orderPausedTill: true,
      }));
      const newGroup = groups.map((item: any) => ({
        ...item,
        members:
          item.name === "Others"
            ? [...item.members, ...filteredUnverified]
            : item.members,
      }));
      const updatedGroup: any = !!newGroup?.length
        ? newGroup?.map((group: any) => ({
            groupName: group.name,
            isChecked: false,
            id: group.id,
            management_percentage: group.management_percentage,
            member_percentage: group.member_percentage,
            members: group.members.map((item: any) => ({
              isChecked: false,
              name: `${item.first_name} ${item.last_name}`,
              status: item.isActive ? "Active" : "Inactive",
              orderStatus:
                item.unverifed && !!item.orderPausedTill ? "Off" : "On",
              role: item.role.name,
              email: item.email,
              image: item.avatarUrl,
              id: item.id,
              unverified: !!item.unverifed,
            })),
          }))
        : [];
      await setTeamGroups(updatedGroup);
      setTeamTabGroup(groups?.length);
    } catch (error) {
      console.log(error);
    }
    setIsGroupLoading(false);
  }, [setTeamTabGroup]);

  const getTeamMembers = useCallback(async () => {
    setIsGroupLoading(true);
    try {
      const { data } = await FetchTeamMembers({});
      const { teamMembers: returnedTeamMembers } = data;
      setTeamMembers(
        returnedTeamMembers
          .filter((item: any) => !!item?.invitee)
          .map((item: any) => ({
            ...item,
            id: item.invitee.id,
          }))
      );
    } catch (error) {
      console.log(error);
    }
    setIsGroupLoading(false);
  }, []);

  const openTeamModal = () => {
    setIsCreateTeamModalOpen(true);
  };

  const closeTeamModal = () => {
    setIsCreateTeamModalOpen(false);
  };

  const openInviteTeamModal = () => {
    setIsInviteTeamModalOpen(true);
  };

  const closeInviteTeamModal = () => {
    setIsInviteTeamModalOpen(false);
  };

  useEffect(() => {
    if (!teamGroups) {
      handleFetchTeamGroup();
    }

    if (!teamMembers) {
      getTeamMembers();
    }
  }, [handleFetchTeamGroup, teamGroups, teamMembers, getTeamMembers]);

  return {
    teamGroups,
    teamMembers,
    isCreateTeamModalOpen,
    openTeamModal,
    closeTeamModal,
    openInviteTeamModal,
    closeInviteTeamModal,
    isInviteTeamModalOpen,
    mobileOpenValue,
    toggleOpenValue,
    isGroupLoading,
    handleFetchTeamGroup,
  };
};

export default useDashboardTeam;

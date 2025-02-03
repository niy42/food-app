"use client";

import { useDashboardLayout } from "@/components/DashboardLayout/hooks/useDashboardLayout";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";

const useDashboardTeam = () => {
  const [teamGroups, setTeamGroups] = useState<any>(null);
  const [teamMembers, setTeamMembers] = useState<any[] | null>(null);
  const [isCreateTeamModalOpen, setIsCreateTeamModalOpen] = useState(false);
  const [isInviteTeamModalOpen, setIsInviteTeamModalOpen] = useState(false);
  const [isGroupLoading, setIsGroupLoading] = useState(false);
  const [mobileOpenValue, setMobileOpenValue] = useState<number | null>(0);
  const { handleFetchTeamGroups, handleFetchTeamMember } = useDashboardLayout();

  const toggleOpenValue = (num: number) => {
    setMobileOpenValue(num === mobileOpenValue ? null : num);
  };

  const handleFetchTeamGroup = async () => {
    setIsGroupLoading(true);
    try {
      console.log("Running Fetch team groups");
      const data = await handleFetchTeamGroups();
      const updatedGroup: any = !!data?.length
        ? data.map((group: any) => ({
            groupName: group.name,
            isChecked: false,
            id: group.id,
            management_percentage: group.management_percentage,
            member_percentage: group.member_percentage,
            members: group.members.map((item: any) => ({
              isChecked: false,
              name: `${item.last_name} ${item.first_name}`,
              status: item.isActive ? "Active" : "Inactive",
              orderStatus: !!item.orderPausedTill ? "Off" : "On",
              role: item.role.name,
              email: item.email,
              image: item.avatarUrl,
              id: item.id,
            })),
          }))
        : [];
      await setTeamGroups(updatedGroup);
    } catch (error) {
      console.log(error);
    }
    setIsGroupLoading(false);
  };

  const getTeamMembers = async () => {
    setIsGroupLoading(true);
    try {
      const data = await handleFetchTeamMember();
      const { teamMembers: returnedTeamMembers } = data;
      setTeamMembers(
        returnedTeamMembers.filter((item: any) => !!item?.invitee)
      );
    } catch (error) {
      console.log(error);
    }
    setIsGroupLoading(false);
  };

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
  }, []);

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

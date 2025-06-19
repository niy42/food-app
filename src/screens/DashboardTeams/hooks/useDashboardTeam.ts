/* hooks/useDashboardTeam.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useCallback } from "react";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";

interface Invitee {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

interface TeamMember {
  id: number; // teamMembers.id
  email: string;
  token: string;
  accepted: boolean;
  invitee?: Invitee;
  role?: any;
}

interface GroupMember {
  id: number; // invitee.id
  first_name: string;
  last_name: string;
  email: string;
  isActive: boolean;
  orderPausedTill: string | null;
  role: { name: string };
  avatarUrl?: string;
  unverified?: boolean;
}

interface Group {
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
    teamMemberId: number; // For team tasks
    groupMemberId: number; // For group tasks
    unverified: boolean;
  }[];
}

const useDashboardTeam = ({
  setTeamTabGroup,
}: {
  setTeamTabGroup: React.Dispatch<any>;
}) => {
  const [teamGroups, setTeamGroups] = useState<Group[] | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[] | null>(null);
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
      const [groupResponse, membersResponse] = await Promise.all([
        getTeamGroups(),
        FetchTeamMembers({}),
      ]);
      console.log(
        "useDashboardTeam getTeamGroups response:",
        groupResponse.data
      ); // Debug
      console.log(
        "useDashboardTeam FetchTeamMembers response:",
        membersResponse.data
      ); // Debug
      const { groups, unverified } = groupResponse.data;
      const teamMembers = membersResponse.data.teamMembers || [];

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

      const newGroup = groups.map((item: any) => ({
        ...item,
        members:
          item.name === "Others"
            ? [...item.members, ...filteredUnverified]
            : item.members,
      }));

      const updatedGroup: Group[] = newGroup?.length
        ? newGroup.map((group: any) => ({
            groupName: group.name,
            isChecked: false,
            id: group.id,
            management_percentage: group.management_percentage,
            member_percentage: group.member_percentage,
            members: group.members.map((item: GroupMember) => {
              const teamMemberId = getTeamMemberId(item.email);
              return {
                isChecked: false,
                name:
                  `${item.first_name} ${item.last_name}`.trim() || item.email,
                status: item.isActive ? "Active" : "Inactive",
                orderStatus: item.orderPausedTill ? "Off" : "On",
                role: item.role.name,
                email: item.email,
                image: item.avatarUrl,
                teamMemberId: teamMemberId || item.id, // For team tasks
                groupMemberId: item.id, // For group tasks
                unverified: !!item.unverified,
              };
            }),
          }))
        : [];

      console.log("useDashboardTeam updatedGroup:", updatedGroup); // Debug
      setTeamGroups(updatedGroup);
      setTeamMembers(teamMembers);
      setTeamTabGroup(groups?.length);
    } catch (error) {
      console.error("Error fetching team groups:", error);
    }
    setIsGroupLoading(false);
  }, [setTeamTabGroup]);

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
  }, [handleFetchTeamGroup, teamGroups]);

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

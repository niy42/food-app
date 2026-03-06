/* hooks/useDashboardTeam.tsx */
import { useEffect, useState, useCallback } from "react";
import { appendQueryParams, removeUserSession } from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { useDashboardData } from "@/utils/useDashboardData";
import { GroupType } from "../dashboardTeams";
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

const useDashboardTeam = () => {
  const [teamGroups, setTeamGroups] = useState<Group[] | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[] | null>(null);
  const [isCreateTeamModalOpen, setIsCreateTeamModalOpen] = useState(false);
  const [isInviteTeamModalOpen, setIsInviteTeamModalOpen] = useState(false);
  const [group, setGroup] = useState<GroupType | null>(null);

  const [isGroupLoading, setIsGroupLoading] = useState(false);
  const [mobileOpenValue, setMobileOpenValue] = useState<number | null>(null);
  const { handleNavigation } = usePush();
  const { business, resetUserReduxData } = useUser();
  const {
    updateDashboardTeamMembers,
    updateDashboardGroup,
    reduxDashboardData,
  } = useDashboardData();

  const toggleOpenValue = (num: number) => {
    setMobileOpenValue(num === mobileOpenValue ? null : num);
  };

  const handleFetchTeamGroup = useCallback(async () => {
    setIsGroupLoading(true);
    try {
      const groupResponse = reduxDashboardData?.teamGroup;
      const teamMembers = reduxDashboardData?.teamMember?.teamMembers;
      const { groups, unverified } = groupResponse;

      const getTeamMemberId = (email: string): number | undefined => {
        const member = teamMembers.find((m: TeamMember) => m.email === email);
        return member?.id;
      };

      const filteredUnverified = unverified?.map((item: GroupMember) => ({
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
        ? newGroup?.map((group) => ({
              groupName: group.name,
              isChecked: false,
              id: group.id,
              management_percentage: group.management_percentage,
              member_percentage: group.member_percentage,
              members: (group.members as GroupMember[]).map(
                (item: GroupMember) => {
                  const teamMemberId = getTeamMemberId(item.email);
                  return {
                    isChecked: false,
                    name:
                      `${item.first_name} ${item.last_name}`.trim() ||
                      item.email,
                    status: item.isActive ? "Active" : "Inactive",
                    orderStatus: item.orderPausedTill ? "Off" : "On",
                    role: item.role.name,
                    email: item.email,
                    image: item.avatarUrl,
                    teamMemberId: teamMemberId || item.id,
                    groupMemberId: item.id,
                    unverified: !!item?.unverified,
                  };
                }
              ),
            }))
        : [];

      setTeamGroups(updatedGroup);
      setTeamMembers(teamMembers);
    } catch (error) {
      console.error("Error fetching team groups:", error);
    }
    setIsGroupLoading(false);
  }, []);

  async function refetchData() {
    try {
      const { data } = await FetchTeamMembers({});
      updateDashboardTeamMembers(data);
      const { data: groupData } = await getTeamGroups();
      updateDashboardGroup(groupData);
    } catch (error) {
      console.error(error);
    }
  }

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: "employee" });
    }
    handleNavigation(link);
  };

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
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
    handleFetchTeamGroup();
  }, [
    reduxDashboardData?.teamGroup,
    reduxDashboardData?.teamMember?.teamMembers,
  ]);

  return {
    business,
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
    navigateToSettings,
    logoutUser,
    group,
    setGroup,
    refetchData,
  };
};

export default useDashboardTeam;

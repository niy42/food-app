/* hooks/useCustomTableActions.tsx */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { inviteMembers } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Invitee {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

interface TeamMember {
  teamMemberId: number;
  groupMemberId: number;
  name: string;
  email?: string;
  status: string;
  isChecked?: boolean;
  orderStatus: string;
  role: string;
  image?: string;
  unverified?: boolean;
  accepted?: boolean;
  token?: string;
  invitee?: Invitee;
}

export interface Group {
  groupId?: number;
  groupName: string;
  isChecked?: boolean;
  members: TeamMember[];
}

const useCustomTableActions = () => {
  const { push } = useRouter();
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [isEditTeamModal, setIsEditTeamModal] = useState(false);
  const [isDeleteTeamModal, setIsDeleteTeamModal] = useState(false);
  const [loadingMemberId, setLoadingMemberId] = useState<number | null>(null);

  // ======== MODALS STATE ================ //
  const [isPauseOrderOpen, setIsPauseOrderOpen] = useState(false);
  const [isActivateOrderOpen, setIsActivateOrderOpen] = useState(false);
  const [isMoveMemberOpen, setIsMoveMemberOpen] = useState(false);
  const [isRemoveMemberOpen, setIsRemoveMemberOpen] = useState(false);
  const [isRemoveFromTeamOpen, setIsRemoveFromTeamOpen] = useState(false);
  const [isMakeMemberInactiveOpen, setIsMakeMemberInactiveOpen] =
    useState(false);
  const [isMakeMemberActiveOpen, setIsMakeMemberActiveOpen] = useState(false);

  const { errorToast, successToast } = useToast();

  // ======== HANDLE OPEN & CLOSE MODALS ================ //
  const openPauseOrderModal = () => setIsPauseOrderOpen(true);
  const closePauseOrderModal = () => setIsPauseOrderOpen(false);

  const openActivateOrderModal = () => setIsActivateOrderOpen(true);
  const closeActivateOrderModal = () => setIsActivateOrderOpen(false);

  const openMoveMemberModal = () => setIsMoveMemberOpen(true);
  const closeMoveMemberModal = () => setIsMoveMemberOpen(false);

  const openRemoveMemberModal = () => setIsRemoveMemberOpen(true);
  const closeRemoveMemberModal = () => setIsRemoveMemberOpen(false);

  const openRemoveFromTeamModal = () => setIsRemoveFromTeamOpen(true);
  const closeRemoveFromTeamModal = () => setIsRemoveFromTeamOpen(false);

  const openMakeMemberInactiveModal = () => setIsMakeMemberInactiveOpen(true);
  const closeMakeMemberInactiveModal = () => setIsMakeMemberInactiveOpen(false);

  const openMakeMemberActiveModal = () => setIsMakeMemberActiveOpen(true);
  const closeMakeMemberActiveModal = () => setIsMakeMemberActiveOpen(false);

  const handleViewDetails = (data: TeamMember) => {
    setSelectedMember(data);
    push(`${DashboardRoutes.teams}/${data.teamMemberId}`);
  };

  const handlePauseOrder = (data: TeamMember) => {
    setSelectedMember(data);
    openPauseOrderModal();
  };

  const handleActivateOrder = (data: TeamMember, group: Group) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    openActivateOrderModal();
  };

  const handleMoveToGroup = (data: TeamMember) => {
    setSelectedMember(data);
    openMoveMemberModal();
  };

  const handleRemoveFromGroup = (data: TeamMember, group: Group) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    openRemoveMemberModal();
  };

  const handleMakeInactive = (data: TeamMember, group: Group) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    openMakeMemberInactiveModal();
  };

  const handleMakeActive = (data: TeamMember, group: Group) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    openMakeMemberActiveModal();
  };

  const handleRemoveTeamMember = (data: TeamMember) => {
    setSelectedMember(data);
    openRemoveFromTeamModal();
  };

  const handleUpdateGroupStatus = async (
    data: TeamMember,
    handleFetchTeamGroup: () => void
  ) => {
    try {
      setLoadingMemberId(data.groupMemberId);
      handleFetchTeamGroup();
    } catch (error: any) {
      console.error("Error updating group status:", error);
      errorToast(error.message);
    } finally {
      setLoadingMemberId(null);
    }
  };

  const optionsArrayOneFunc = (member: TeamMember) => {
    const memberStatus =
      member.status === "Active" ? "Make inactive" : "Make Active";
    const memberOrderStatus =
      member.orderStatus === "On" ? "Pause order" : "Activate Orders";
    return [
      "View details",
      memberOrderStatus,
      "Move to another group",
      "Remove from group",
      memberStatus,
      "Remove team member",
    ];
  };

  const actionsFunc = (member: TeamMember) => {
    const memberStatus =
      member.status === "Active"
        ? { "Make inactive": handleMakeInactive }
        : { "Make Active": handleMakeActive };
    const memberOrderStatus =
      member.orderStatus === "On"
        ? { "Pause order": handlePauseOrder }
        : { "Activate Orders": handleActivateOrder };
    return {
      "View details": handleViewDetails,
      ...memberOrderStatus,
      "Move to another group": handleMoveToGroup,
      "Remove from group": handleRemoveFromGroup,
      ...memberStatus,
      "Remove team member": handleRemoveTeamMember,
    };
  };

  async function onReInviteMember(member: TeamMember) {
    setLoadingMemberId(member.groupMemberId);
    try {
      const reqData: any = {
        invitees: [
          {
            email: member.email ?? "",
            role: member.role || undefined,
          },
        ],
      };
      await inviteMembers(reqData);
      successToast(`Re-invitation sent to ${member.name || "member"}`);
    } catch (error: any) {
      console.error("onReInviteMember error:", error.message);
      errorToast(error.message);
    } finally {
      setLoadingMemberId(null);
    }
  }

  const groupMembersOptionsArray = (
    data: TeamMember,
    group?: Group
  ): { name: string; value: string; component: React.JSX.Element }[] => {
    const actions = actionsFunc(data);
    if (data?.unverified) {
      return [
        {
          name: "View details",
          value: "View details",
          component: (
            <button
              className="text-center text-xs font-medium text-textSecondaryGrey"
              key={`View details`}
              onClick={() => handleViewDetails(data)}
            >
              View details
            </button>
          ),
        },
        {
          name: "Re-invite member",
          value: "Re-invite member",
          component: (
            <button
              className="text-center text-xs font-medium text-textSecondaryGrey"
              key={`Re-invite member`}
              onClick={() => onReInviteMember(data)}
            >
              Re-invite member
            </button>
          ),
        },
      ];
    } else {
      return optionsArrayOneFunc(data).map((arrayValue, index) => ({
        name: arrayValue,
        value: arrayValue,
        component: (
          <button
            className="text-center text-xs font-medium text-textSecondaryGrey"
            key={`${arrayValue}-${index}`}
            onClick={() => {
              const action = (
                actions as Record<
                  string,
                  ((data: TeamMember, group?: Group) => void) | undefined
                >
              )[arrayValue];
              if (action) {
                action(data, group);
              }
            }}
          >
            {arrayValue}
          </button>
        ),
      }));
    }
  };

  const optionsArrayTwo = ["Edit group", "Delete group"];
  const optionsActionsFunc = {
    "Edit group": () => setIsEditTeamModal(true),
    "Delete group": () => setIsDeleteTeamModal(true),
  };
  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "bottom",
    horizontal: "right",
  };
  const offset: {
    vertical?: number;
    horizontal?: number;
  } = {
    horizontal: 100,
  };

  const groupOptionsArray = optionsArrayTwo.map((arrayValue, index) => ({
    name: arrayValue,
    value: arrayValue,
    component: (
      <span
        key={`${arrayValue}-${index}`}
        className="text-center text-xs font-medium text-textSecondaryGrey"
        onClick={() =>
          optionsActionsFunc[arrayValue as keyof typeof optionsActionsFunc]()
        }
      >
        {arrayValue}
      </span>
    ),
  }));

  const handleClickGroup = (item: Group) => {
    setSelectedGroup(item);
  };

  return {
    groupMembersOptionsArray,
    selectedMember,
    selectedGroup,
    isPauseOrderOpen,
    closePauseOrderModal,
    isMoveMemberOpen,
    closeMoveMemberModal,
    isRemoveMemberOpen,
    closeRemoveMemberModal,
    isMakeMemberInactiveOpen,
    closeMakeMemberInactiveModal,
    isRemoveFromTeamOpen,
    closeRemoveFromTeamModal,
    isMakeMemberActiveOpen,
    closeMakeMemberActiveModal,
    isActivateOrderOpen,
    closeActivateOrderModal,
    alignDialog,
    offset,
    groupOptionsArray,
    isEditTeamModal,
    setIsEditTeamModal,
    handleClickGroup,
    isDeleteTeamModal,
    loadingMemberId,
    setIsDeleteTeamModal,
    handleUpdateGroupStatus,
  };
};

export default useCustomTableActions;

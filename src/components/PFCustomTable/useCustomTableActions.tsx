/* eslint-disable @typescript-eslint/no-explicit-any */
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { inviteMembers } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const useCustomTableActions = () => {
  const { push } = useRouter();
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [isEditTeamModal, setIsEditTeamModal] = useState(false);
  const [isDeleteTeamModal, setIsDeleteTeamModal] = useState(false);

  // ======== MODALS STATE ================ //
  const [isPauseOrderOpen, setIsPauseOrderOpen] = useState(false);
  const [isActivateOrderOpen, setIsActivateOrderOpen] = useState(false);
  const [isMoveMemberOpen, setIsMoveMemberOpen] = useState(false);
  const [isRemoveMemberOpen, setIsRemoveMemberOpen] = useState(false);
  const [isRemoveFromTeamOpen, setIsRemoveFromTeamOpen] = useState(false);
  const [loadingMemberId, setLoadingMemberId] = useState<null | number>(null);
  const [isMakeMemberInactiveOpen, setIsMakeMemberInactiveOpen] =
    useState(false);
  const [isMakeMemberActiveOpen, setIsMakeMemberActiveOpen] = useState(false);

  const { errorToast, successToast } = useToast();

  // ======== HANDLE OPEN & CLOSE MODALS ================ //
  const openPauseOrderModal = () => {
    setIsPauseOrderOpen(true);
  };
  const closePauseOrderModal = () => {
    setIsPauseOrderOpen(false);
  };

  const openActivateOrderModal = () => {
    setIsActivateOrderOpen(true);
  };
  const closeActivateOrderModal = () => {
    setIsActivateOrderOpen(false);
  };

  const openMoveMemberModal = () => {
    setIsMoveMemberOpen(true);
  };
  const closeMoveMemberModal = () => {
    setIsMoveMemberOpen(false);
  };

  const openRemoveMemberModal = () => {
    setIsRemoveMemberOpen(true);
  };
  const closeRemoveMemberModal = () => {
    setIsRemoveMemberOpen(false);
  };

  const openRemoveFromTeamModal = () => {
    setIsRemoveFromTeamOpen(true);
  };
  const closeRemoveFromTeamModal = () => {
    setIsRemoveFromTeamOpen(false);
  };

  const openMakeMemberInactiveModal = () => {
    setIsMakeMemberInactiveOpen(true);
  };
  const closeMakeMemberInactiveModal = () => {
    setIsMakeMemberInactiveOpen(false);
  };

  const openMakeMemberActiveModal = () => {
    setIsMakeMemberActiveOpen(true);
  };
  const closeMakeMemberActiveModal = () => {
    setIsMakeMemberActiveOpen(false);
  };

  const handleViewDetails = (data: any) => {
    setSelectedMember(data);
    push(`${DashboardRoutes.teams}/${data.id}`);
  };

  const handlePauseOrder = (data: any) => {
    setSelectedMember(data);
    openPauseOrderModal();
  };

  const handleActivateOrder = (data: any) => {
    setSelectedMember(data);
    openActivateOrderModal();
  };

  const handleMoveToGroup = (data: any) => {
    setSelectedMember(data);
    openMoveMemberModal();
  };

  const handleRemoveFromGroup = (data: any, group: any) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    openRemoveMemberModal();
  };

  const handleMakeInactive = (data: any) => {
    setSelectedMember(data);
    openMakeMemberInactiveModal();
  };

  const handleMakeActive = (data: any) => {
    setSelectedMember(data);
    openMakeMemberActiveModal();
  };

  const handleRemoveTeamMember = (data: any) => {
    setSelectedMember(data);
    openRemoveFromTeamModal();
  };

  const optionsArrayOneFunc = (member: any) => {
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

  const actionsFunc: any = (member: any) => {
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
      ...{ ...memberOrderStatus },
      "Move to another group": handleMoveToGroup,
      "Remove from group": handleRemoveFromGroup,
      ...{ ...memberStatus },
      "Remove team member": handleRemoveTeamMember,
    };
  };

  async function onReInviteMember(member: {
    id: number;
    email: string;
    role: string;
  }) {

    const invitees = [{ email: member?.email, role: member?.role }];
    setLoadingMemberId(member?.id);
    try {
      await inviteMembers({ invitees });
      successToast("Team Members Invited!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setLoadingMemberId(null);
  }

  const groupMembersOptionsArray: (
    data: any,
    group?: any
  ) => {
    name: string;
    value: string;
    component: React.JSX.Element;
  }[] = (data: any, group) => {
    const actions = actionsFunc(data);
    if (data.unverified) {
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
      return optionsArrayOneFunc(data).map((arrayValue, index) => {
        return {
          name: arrayValue,
          value: arrayValue,
          component: (
            <button
              className="text-center text-xs font-medium text-textSecondaryGrey"
              key={`${arrayValue}-${index}`}
              onClick={() => actions[arrayValue](data, group)}
            >
              {arrayValue}
            </button>
          ),
        };
      });
    }
  };

  const optionsArrayTwo = ["Edit group", "Delete group"];
  const optionsActionsFunc: any = {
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

  const groupOptionsArray = optionsArrayTwo.map((arrayValue, index) => {
    return {
      name: arrayValue,
      value: arrayValue,
      component: (
        <span
          key={`${arrayValue}-${index}`}
          className="text-center text-xs font-medium text-textSecondaryGrey"
          onClick={() => optionsActionsFunc[arrayValue]()}
        >
          {arrayValue}
        </span>
      ),
    };
  });

  const handleClickGroup = (item: any) => {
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
  };
};

export default useCustomTableActions;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const useCustomTableActions = () => {
  const { push } = useRouter();
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);

  // ======== MODALS STATE ================ //
  const [isPauseOrderOpen, setIsPauseOrderOpen] = useState(false);
  const [isMoveMemberOpen, setIsMoveMemberOpen] = useState(false);
  const [isRemoveMemberOpen, setIsRemoveMemberOpen] = useState(false);
  const [isRemoveFromTeamOpen, setIsRemoveFromTeamOpen] = useState(false);
  const [isMakeMemberInactiveOpen, setIsMakeMemberInactiveOpen] =
    useState(false);

  // ======== HANDLE OPEN & CLOSE MODALS ================ //
  const openPauseOrderModal = () => {
    setIsPauseOrderOpen(true);
  };
  const closePauseOrderModal = () => {
    setIsPauseOrderOpen(false);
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

  const handleViewDetails = (data: any) => {
    setSelectedMember(data);
    console.log("Viewing details...", data);
    push(`${DashboardRoutes.teams}/${data.id}`);
  };

  const handlePauseOrder = (data: any) => {
    setSelectedMember(data);
    console.log("Pausing order...", data);
    openPauseOrderModal();
  };

  const handleMoveToGroup = (data: any) => {
    setSelectedMember(data);
    console.log("Moving to another group...", data);
    openMoveMemberModal();
  };

  const handleRemoveFromGroup = (data: any, group: any) => {
    setSelectedMember(data);
    setSelectedGroup(group);
    console.log("Removing from group...", data);
    openRemoveMemberModal();
  };

  const handleMakeInactive = (data: any) => {
    setSelectedMember(data);
    console.log("Making inactive...", data);
    openMakeMemberInactiveModal();
  };

  const handleRemoveTeamMember = (data: any) => {
    setSelectedMember(data);
    console.log("Removing team member...", data);
    openRemoveFromTeamModal();
  };

  const optionsArrayOne = [
    "View details",
    "Pause order",
    "Move to another group",
    "Remove from group",
    "Make inactive",
    "Remove team member",
  ];

  const actions: any = {
    "View details": handleViewDetails,
    "Pause order": handlePauseOrder,
    "Move to another group": handleMoveToGroup,
    "Remove from group": handleRemoveFromGroup,
    "Make inactive": handleMakeInactive,
    "Remove team member": handleRemoveTeamMember,
  };

  const groupMembersOptionsArray: (
    data: any,
    group?: any
  ) => {
    name: string;
    value: string;
    component: React.JSX.Element;
  }[] = (data: any, group) => {
    return optionsArrayOne.map((arrayValue, index) => ({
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
    }));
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
  };
};

export default useCustomTableActions;

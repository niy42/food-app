/* eslint-disable @typescript-eslint/no-explicit-any */
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useRouter } from "next/navigation";
import React from "react";

const useCustomTableActions = () => {
  const { push } = useRouter();
  const handleViewDetails = (data: any) => {
    console.log("Viewing details...", data);
    push(`${DashboardRoutes.teams}/${data.id}`);
  };

  const handlePauseOrder = (data: any) => {
    console.log("Pausing order...", data);
  };

  const handleMoveToGroup = (data: any) => {
    console.log("Moving to another group...", data);
  };

  const handleRemoveFromGroup = (data: any) => {
    console.log("Removing from group...", data);
  };

  const handleMakeInactive = (data: any) => {
    console.log("Making inactive...", data);
  };

  const handleRemoveTeamMember = (data: any) => {
    console.log("Removing team member...", data);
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

  const groupMembersOptionsArray: (data: any) => {
    name: string;
    value: string;
    component: React.JSX.Element;
  }[] = (data: any) => {
    return optionsArrayOne.map((arrayValue, index) => ({
      name: arrayValue,
      value: arrayValue,
      component: (
        <button
          className="text-center text-xs font-medium text-textSecondaryGrey"
          key={`${arrayValue}-${index}`}
          onClick={() => actions[arrayValue](data)}
        >
          {arrayValue}
        </button>
      ),
    }));
  };

  return { groupMembersOptionsArray };
};

export default useCustomTableActions;

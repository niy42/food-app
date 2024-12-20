"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { getTeamGroups } from "@/service/team.service";
import { useEffect, useState } from "react";

const useDashboardTeam = () => {
  const [teamGroups, setTeamGroups] = useState<any>(null);

  const handleFetchTeamGroup = async () => {
    try {
      const { data } = await getTeamGroups();
      const updatedGroup: any = !!data?.length ? data.map((group: any) => ({
        groupName: group.name,
        isChecked: false,
        members: group.members.map((item: any) => ({
          isChecked: false,
          name: `${item.last_name} ${item.first_name}`,
          status: item.isActive ? "Active" : "Inactive",
          orderStatus: item.ordersPausedTill ? "Off" : "On",
          role: "intern",
        })),
      })) : [];
      setTeamGroups(updatedGroup);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!teamGroups) {
      handleFetchTeamGroup();
    }
  }, []);

  return {
    teamGroups,
  };
};

export default useDashboardTeam;

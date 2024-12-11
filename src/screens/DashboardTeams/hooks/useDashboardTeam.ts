"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { getTeamGroups } from "@/service/team.service";
import { useEffect, useState } from "react";

const useDashboardTeam = () => {
  const [teamGroups, setTeamGroups] = useState<any>(null);

  const handleFetchTeamGroup = async () => {
    try {
      const { data } = await getTeamGroups();
      setTeamGroups(data);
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

import useUser from "@/utils/useUser";
// import React, { useEffect } from "react";

const useDashboardMenu = () => {
  const { business, isAdmin, isEmployee } = useUser();

  // useEffect(() => {

  // }, [])
  return {
    business,
    isAdmin,
    isEmployee,
  };
};

export default useDashboardMenu;

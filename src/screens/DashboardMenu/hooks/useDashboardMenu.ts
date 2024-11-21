import useUser from "@/utils/useUser";
// import React, { useEffect } from "react";

const useDashboardMenu = () => {
  const { business } = useUser();

  // useEffect(() => {

  // }, [])
  return {
    business,
  };
};

export default useDashboardMenu;

import { useEffect, useState } from "react";
import { Notifications } from "../notification.moda.constant";
import useServerEvent from "@/utils/useServerEvent";

const useNotificationModal = () => {
  const [allNotifications, setAllNotifications] = useState([]);

  const { data: newNotification } = useServerEvent("notificationList");

  console.log('newNotification:', newNotification, '<====')

  useEffect(()=> {
    if(!newNotification?.length) return;
    setAllNotifications(newNotification?.slice(0, 2));
  }, [newNotification])

  const toggleShowMore = () => {
    if (newNotification.length > 2) {
      setAllNotifications(newNotification?.slice(0, 2));
    } else {
      setAllNotifications(newNotification);
    }
  };

  const clearNotifications = () => {
    setAllNotifications([]);
  };
  return {
    allNotifications,
    toggleShowMore,
    clearNotifications,
  };
};

export default useNotificationModal;

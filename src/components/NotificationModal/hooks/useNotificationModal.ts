import { useEffect, useState } from "react";
import useServerEvent from "@/utils/useServerEvent";
import { getNotification } from "@/service/user.profile.service";

const useNotificationModal = () => {
  const [allNotifications, setAllNotifications] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const { data: newNotification } = useServerEvent("notificationList");

  async function fetchNotifications() {
    const { data } = await getNotification();
    setNotifications(data?.notifications || []);
  }

  useEffect(() => {
    fetchNotifications();
  }, [newNotification]);

  useEffect(() => {
    if (!notifications?.length) return;
    setAllNotifications(notifications?.slice(0, 2));
  }, [notifications]);

  const toggleShowMore = () => {
    if (notifications.length > 2) {
      setAllNotifications(notifications?.slice(0, 2));
    } else {
      setAllNotifications(notifications);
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

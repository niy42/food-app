import { useState } from "react";
import { Notifications } from "../notification.moda.constant";

const useNotificationModal = () => {
  const [allNotifications, setAllNotifications] = useState(
    Notifications.slice(0, 2)
  );

  const toggleShowMore = () => {
    if (allNotifications.length > 2) {
      setAllNotifications(Notifications.slice(0, 2));
    } else {
      setAllNotifications(Notifications);
    }
  };

  const clearNotifications = () => {
    setAllNotifications([]);
  }
  return {
    allNotifications,
    toggleShowMore,
    clearNotifications,
  };
};

export default useNotificationModal;

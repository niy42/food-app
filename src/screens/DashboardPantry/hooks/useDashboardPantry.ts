import { useState } from "react";

const useDashboardPantry = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return { openModal, closeModal, isOpen };
};

export default useDashboardPantry;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";

const useCustomMealCard = () => {
  const [value, setValue] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const onClose = () => {
    setIsOpen(false);
  };

  const onOpen = () => {
    setIsOpen(true);
  };

  return {
    value,
    setValue,
    onClose,
    onOpen,
    isOpen,
  };
};

export default useCustomMealCard;

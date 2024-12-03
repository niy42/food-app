import classNames from "classnames";
import React, { FC, ReactNode } from "react";

import { Box, Fade, Modal as MUIModal } from "@mui/material";

interface PFModalProps {
  children?: ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
  id?: string;
  height?: number | string;
  width?: number | string;
  modalStyle?: React.CSSProperties;
  disableEnforceFocus?: boolean;
  defaultTop?: boolean;
}

export const PFModal: FC<PFModalProps> = ({
  children,
  className,
  isOpen,
  onClose,
  modalStyle,
  disableEnforceFocus,
  defaultTop = true,
  ...props
}) => {
  const defaultModalStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <MUIModal
      open={isOpen}
      onClose={onClose}
      closeAfterTransition
      disableEnforceFocus={disableEnforceFocus}
      sx={{ ...defaultModalStyle, ...modalStyle }}
      {...props}
    >
      <Fade in={isOpen}>
        <Box
          className={classNames(
            `absolute left-1/2 ${defaultTop && 'top-1/2'} transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-lg p-4 transition-transform duration-300 ease-in-out outline-none border-none`,
            { "animate-slide-in": isOpen, "animate-slide-out": !isOpen },
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </Box>
      </Fade>
    </MUIModal>
  );
};

import classNames from "classnames";
import React, { FC, ReactNode } from "react";
import { Box, Modal as MUIModal } from "@mui/material";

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
  height,
  width,
  ...props
}) => {
  const defaultModalStyle = {
    display: "flex",
    alignItems: { xs: "flex-end", sm: "center" },
    justifyContent: "center",
    backdropFilter: { xs: "blur(4px)", sm: "none" },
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
      <Box
        sx={{
          width: { xs: "100%", sm: width || "auto" },
          maxWidth: { xs: "100%", sm: "900px" },
          height: { xs: "70vh", sm: height || "auto" },
          maxHeight: { xs: "90vh", sm: "auto" },
          overflowY: { xs: "auto", sm: "visible" },
          scrollbarWidth: { xs: "none", sm: "auto" },
          "&::-webkit-scrollbar": { display: { xs: "none", sm: "block" } },
          bgcolor: "white",
          borderRadius: { xs: "16px 16px 0 0", sm: "16px" },
          p: { xs: 0, sm: 4 },
          position: "absolute",
          top: { xs: "auto", sm: defaultTop ? "50%" : "auto" },
          left: { xs: "auto", sm: "50%" },
          transform: {
            xs: isOpen ? "translateY(0)" : "translateY(100%)",
            sm: defaultTop ? "translate(-50%, -50%)" : "translateX(-50%)",
          },
          transition: "transform 0.3s ease-in-out",
          outline: "none",
          border: "none",
          boxShadow: { xs: 24, sm: "0px 4px 24px rgba(0, 0, 0, 0.1)" },
        }}
        className={classNames("p-4", className)}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </Box>
    </MUIModal>
  );
};

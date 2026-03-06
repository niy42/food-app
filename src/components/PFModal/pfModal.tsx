import classNames from "classnames";
import React, { FC, ReactNode } from "react";
import {
  Box,
  Modal as MUIModal,
  Slide,
  useMediaQuery,
  useTheme,
} from "@mui/material";

interface PFModalProps {
  children?: ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
  id?: string;
  maxHeight?: number | string;
  height?: number | string;
  width?: number | string;
  radius?: string;
  modalStyle?: object;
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
  radius,
  maxHeight,
  ...props
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const defaultModalStyle = {
    display: "flex",
    alignItems: isMobile ? "flex-end" : "center",
    justifyContent: "center",
    backdropFilter: isMobile ? "blur(4px)" : "none",
  };

  const modalContent = (
    <Box
      sx={{
        width: { xs: "100%", sm: width || "auto" },
        maxWidth: { xs: "100%", sm: "900px" },
        height: { xs: "auto", sm: height || "auto" },
        maxHeight: { xs: maxHeight || "80vh", sm: maxHeight || "auto" },
        overflowY: { xs: "auto", sm: "visible" },
        scrollbarWidth: { xs: "none", sm: "auto" },
        "&::-webkit-scrollbar": { display: { xs: "none", sm: "block" } },
        bgcolor: "white",
        borderRadius: { xs: radius || "16px 16px 0 0", sm: "16px" },
        p: { xs: 0, sm: 4 },
        position: "absolute",
        top: isMobile ? "auto" : defaultTop ? "50%" : "auto",
        bottom: isMobile ? "0" : "auto",
        left: isMobile ? "0" : "50%",
        transform: isMobile
          ? "translate(0, 100%)"
          : defaultTop
          ? "translate(-50%, -50%)"
          : "translateX(-50%)",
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
  );

  return (
    <MUIModal
      open={isOpen}
      onClose={onClose}
      closeAfterTransition
      disableEnforceFocus={disableEnforceFocus}
      sx={{ ...defaultModalStyle, ...modalStyle }}
      {...props}
    >
      {isMobile ? (
        <Slide
          direction="up"
          in={isOpen}
          timeout={500}
          mountOnEnter
          unmountOnExit
        >
          {modalContent}
        </Slide>
      ) : (
        modalContent
      )}
    </MUIModal>
  );
};

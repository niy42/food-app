import { ReactNode } from "react";
import Badge, { BadgeProps } from "@mui/material/Badge";
import classNames from "classnames";

interface MUIBadgeProps extends BadgeProps {
  className?: string;
  children?: ReactNode;
  isActive?: boolean;
  defaultClass?: boolean;
}

export function PFBadge({
  className,
  isActive,
  children,
  defaultClass,
  ...props
}: MUIBadgeProps) {
  return (
    <Badge
      className={classNames(
        `${
          defaultClass
            ? `pf-badge !normal-case text-[#2E0352] text-sm rounded-full py-2 !px-4 ${
                isActive ? "bg-[#F6AC62] font-semibold" : "bg-badgeBg "
              }`
            : ""
        }`,
        className
      )}
      {...props}
      classes={{ root: className }}
    >
      {children}
    </Badge>
  );
}

import Textarea, { TextareaProps } from "@mui/joy/Textarea";
import classNames from "classnames";
import { ReactNode } from "react";

interface MUITextAreaProps extends TextareaProps {
  className?: string;
  children?: ReactNode; // Allow rendering custom JSX as children
}

export function PFTextArea({ className, children, ...props }: MUITextAreaProps) {
  return (
    <Textarea className={classNames(className)} {...props}>
      {children}
    </Textarea>
  );
}

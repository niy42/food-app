/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "*.svg" {
  import * as React from "react";
  export const ReactComponent: React.FunctionComponent<
    React.SVGProps<SVGSVGElement>
  >;
  const src: string;
  export default src;
}

declare module "*.png" {
  const value: string;
  export default value;
}

declare global {
  interface Window {
    BrevoConversationsID?: string;
    BrevoConversations?: {
      init?: () => void;
      [key: string]: any; // Add this to allow flexibility
    };
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-rest-params */
"use client";
import { useEffect } from "react";
const BrevoChatWidget = () => {
  useEffect(() => {
    // Prevent multiple script injections
    if (document.getElementById("brevo-conversations-script")) return;
    (function (d, w: any, c) {
      w.BrevoConversationsID = "682b41309924d328170e046c";
      w[c] =
        w[c] ||
        function () {
          (w[c].q = w[c].q || []).push(arguments);
        };
      w.BrevoConversationsSetup = {
        buttonPosition: "br",
      };
      const s = d.createElement("script");
      s.id = "brevo-conversations-script";
      s.async = true;
      s.src = "https://conversations-widget.brevo.com/brevo-conversations.js";
      s.onload = function () {
        setTimeout(() => {
          if (typeof w.BrevoConversations !== "undefined") {
            w.BrevoConversations("hide");
          }
        }, 2000);
      };
      d.head?.appendChild(s);
    })(document, window, "BrevoConversations");

    return () => {
      if ((window as any)?.BrevoConversations) {
        (window as any).BrevoConversations("hide");
      }
    };
  }, []);

  return null;
};
export default BrevoChatWidget;

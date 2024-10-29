"use client";

import React, { useEffect, useState } from "react";

import { Typography } from "@mui/material";

import classNames from "classnames";
import { formatCountdownText } from "@/utils/helpers";

interface CountdownProps {
  onResend?: () => void;
  duration?: number;
  className?: string;
  autoStart?: boolean;
  resendText?: string;
  countdownText?: string;
  resendClassName?: string;
  countDownClassName?: string;
}

export const PFCountDown: React.FC<CountdownProps> = ({
  onResend,
  className,
  duration = 60,
  resendClassName,
  autoStart = true,
  countDownClassName,
  resendText = "Resend OTP",
  countdownText = "Resend OTP in",
}) => {
  const [seconds, setSeconds] = useState(duration);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds - (autoStart ? 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [autoStart]);

  const handleResend = () => {
    setSeconds(duration);
    if (onResend) {
      onResend();
    }
  };

  return (
    <div className={classNames("text-center", className)}>
      {seconds > 0 ? (
        <Typography
          className={classNames(
            "text-base font-normal text-textColorGray500 font-jost",
            countDownClassName
          )}
        >
          {formatCountdownText(seconds, countdownText)}
        </Typography>
      ) : (
        <Typography
          className={classNames(
            resendClassName,
            "cursor-pointer font-extrabold text-primary-main"
          )}
          onClick={handleResend}
        >
          {resendText}
        </Typography>
      )}
    </div>
  );
};

import React from "react";

import { avatarGenerator } from "../../utils/avatarGenerator";
import Image, { StaticImageData } from "next/image";

interface PFAvatarVisualProps {
  identityString?: string | StaticImageData;
  imageLink?: string | StaticImageData;
  imageData?: string | StaticImageData;
  className?: string;
  size?: number;
}

export const PFAvatarVisual: React.FC<PFAvatarVisualProps> = ({
  identityString,
  imageLink,
  imageData,
  className,
  size = 26,
}) => {
  const src =
    imageLink ||
    imageData ||
    (identityString &&
      avatarGenerator({ identityString: identityString || "1", size }));

  return (
    src && (
      <Image
        src={src}
        alt="User Avatar"
        style={{ width: size, height: size }}
        className={className}
        width={size}
        height={size}
      />
    )
  );
};

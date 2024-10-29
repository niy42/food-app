import React from 'react';

import { avatarGenerator } from '../../utils/avatarGenerator';

interface PFAvatarVisualProps {
  identityString?: string;
  imageLink?: string;
  imageData?: string;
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
      avatarGenerator({ identityString: identityString || '1', size }));

  return (
    src && (
      <img
        src={src}
        alt="User Avatar"
        style={{ width: size, height: size }}
        className={className}
      />
    )
  );
};

import md5 from 'md5'
import { StaticImageData } from 'next/image';

export interface AvatarGeneratorProps {
  identityString: string | StaticImageData;
  size?: number;
}

export const avatarGenerator = (arg: AvatarGeneratorProps): string => {
  const { identityString, size = 26 } = arg;
  const hash = md5(JSON.stringify(identityString));

  const color = `#${hash.substring(0, 6)}`;
  const maxOffset = size / 2 - 1.5;

  function rotatePoint(
    point: { x: number; y: number },
    center: { x: number; y: number },
    degrees: number,
  ) {
    const radians = (Math.PI / 180) * degrees;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const nx =
      cos * (point.x - center.x) + sin * (point.y - center.y) + center.x;
    const ny =
      cos * (point.y - center.y) - sin * (point.x - center.x) + center.y;

    return {
      x: Math.min(Math.max(nx, center.x - maxOffset), center.x + maxOffset),
      y: Math.min(Math.max(ny, center.y - maxOffset), center.y + maxOffset),
    };
  }

  const rotationDegrees1 = parseInt(hash.substring(2, 4), 16) % 360;
  const rotationDegrees2 = parseInt(hash.substring(4, 6), 16) % 360;

  // Calculate new positions based on rotation within the circle
  const newPos1 = rotatePoint(
    { x: 8.5, y: 7.5 },
    { x: 13, y: 13 },
    rotationDegrees1,
  );
  const newPos2 = rotatePoint(
    { x: 20.5, y: 13.5 },
    { x: 13, y: 13 },
    rotationDegrees2,
  );

  const svg = `<svg width="${size}" height="${size}" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="13" cy="13" r="13" fill="${color}"/>
    <circle cx="${newPos1.x}" cy="${newPos1.y}" r="1.5" fill="black"/>
    <circle cx="${newPos2.x}" cy="${newPos2.y}" r="1.5" fill="black"/>
    <path d="M9 18C9 18 10.3333 22.0625 15 20.5" stroke="black" transform="rotate(${rotationDegrees1} 13 13)"/>
    <path d="M4 15.5C6.4 13.5 6.5 11.5 8.5 11.5C10.5 11.5 9.5 11.7778 11.5 13C13.5 14.2222 19.5 9 19.5 9" stroke="white" transform="rotate(${rotationDegrees2} 13 13)"/>
  </svg>`;

  const base64 = btoa(svg);

  return `data:image/svg+xml;base64,${base64}`;
};

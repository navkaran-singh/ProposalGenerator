import React from "react";

const ArrowImage = ({ size = 20, color = "#000000", rotate = 0 }) => {
  return (
    <svg
      xmlns:xlink="http://www.w3.org/1999/xlink"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      style={{ transform: `rotate(${rotate}deg)` }}
      viewBox="0 0 48 48"
      fill="none"
    >
      <rect width="48" height="48" fill="white" fill-opacity="0.01" />
      <path
        d="M36 24.0083H12"
        stroke={color}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M24 12L36 24L24 36"
        stroke={color}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default ArrowImage;

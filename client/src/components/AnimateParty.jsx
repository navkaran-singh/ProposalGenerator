import React, { useMemo } from "react";
import { motion } from "motion/react";

const animationStyle = `
  @keyframes pop {
    0% {
      transform: translateY(0) translateX(0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translateY(var(--translate-y, -100px)) translateX(var(--translate-x, 0)) scale(0);
      opacity: 0;
    }
  }

  .animate-pop {
    animation: pop 3s ease-out forwards;
  }
`;

// --- SVG Shape Components ---
const Star = ({ color, ...props }) => (
  <svg
    {...props}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
  </svg>
);

const Ribbon = ({ color, ...props }) => (
  <svg
    {...props}
    width="24"
    height="24"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 1C1 5 5 6 6 11"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- Collections of Shapes and Colors ---
const shapes = [Star, Ribbon];
const colors = [
  "#4285F4",
  "#DB4437",
  "#F4B400",
  "#0F9D58",
  "#e84393",
  "#6c5ce7",
];

const Fragment = () => {
  const { style, Shape, color } = useMemo(() => {
    const size = Math.random() * 20 + 5;
    const translateX = (Math.random() - 0.5) * 800;
    const translateY = (Math.random() - 0.5) * 800;
    const animationDelay = Math.random() * 0.2;
    const rotation = Math.random() * 360;

    // ✨ NEW: Add a random offset to the starting position
    const initialOffsetX = (Math.random() - 0.5) * 40; // Randomly sets a starting point between -20px and 20px on the x-axis
    const initialOffsetY = (Math.random() - 0.5) * 40; // Randomly sets a starting point between -20px and 20px on the y-axis

    const ShapeComponent = shapes[Math.floor(Math.random() * shapes.length)];
    const chosenColor = colors[Math.floor(Math.random() * colors.length)];

    return {
      style: {
        width: `${size}px`,
        height: `${size}px`,
        // ✨ UPDATED: Use CSS calc() to apply the random offset to the centered position
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,

        transform: `rotate(${rotation}deg)`,
        // Custom properties for animation
        "--translate-x": `${translateX}px`,
        "--translate-y": `${translateY}px`,
        animationDelay: `${animationDelay}s`,
      },
      Shape: ShapeComponent,
      color: chosenColor,
    };
  }, []);

  return <Shape color={color} className="absolute animate-pop" style={style} />;
};

const AIGenerationOverlay = ({ isVisible }) => {
  if (!isVisible) return null;

  const fragments = useMemo(
    () => Array.from({ length: 150 }).map((_, i) => <Fragment key={i} />),
    []
  );

  return (
    <motion.div className="absolute rounded-2xl inset-0 z-50 overflow-hidden pointer-events-none">
      {/* Backdrop Blur */}
      <div className="absolute inset-0"></div>

      {/* Floating Fragments */}
      <div className="relative w-full h-full">{fragments}</div>
    </motion.div>
  );
};

const AnimateParty = () => {
  return (
    <>
      <style>{animationStyle}</style>
      <AIGenerationOverlay isVisible={true} />
    </>
  );
};

export default AnimateParty;

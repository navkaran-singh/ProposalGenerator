import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MaskedCursor({ hovered }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const maskSize = hovered ? 200 : 20; // The size of the circular mask

  // tracking mouse position
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 h-full w-full pointer-events-none"
      style={{
        // This div is the container for our mask effect
        // It uses mix-blend-mode to "cut out" the content below
        // backgroundColor: "white", // Must match the background of your page content
        mixBlendMode: "difference",
      }}
    >
      <motion.div
        className="absolute bg-white rounded-full"
        // Animate the circle to follow the mouse
        animate={{
          // We subtract half the size to center the mask on the cursor
          x: mousePosition.x - maskSize / 2,
          y: mousePosition.y - maskSize / 2,
          // Animate width and height for a nice effect on hover (optional)
          width: maskSize,
          height: maskSize,
        }}
        // The transition creates the smooth "trailing" effect
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />
    </motion.div>
  );
}

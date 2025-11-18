import React from "react";
import { motion } from "motion/react";

const Gradient = ({ signup = false }) => {
  return (
    <div className="">
      {/* Soft Blue Radial Gradient Glow */}
      {!signup && (
        <div className="pointer-events-none">
          <div className="blop1"></div>
          <div className="blop2"></div>
        </div>
      )}
      {signup && (
        <div className="pointer-events-none">
          <div className="blop3"></div>
          <div className="blop4"></div>
        </div>
      )}
    </div>
  );
};

export default Gradient;

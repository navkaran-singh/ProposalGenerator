import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import ArrowImage from "../images/ArrowImage";
import Gradient from "./Gradient";

import MaskedCursor from "./MaskedCursor";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [arrayShow, setArrayShow] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const array = ["Paste Job Description", "Click Generate", "Draft in Gmail"];
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (arrayShow) {
      const interval = setInterval(() => {
        setIndex((prevIndex) => (prevIndex + 1) % array.length);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [arrayShow]);

  scrollYProgress.onChange((latest) => {
    if (!visible && latest > 0.5) {
      setVisible(true);
      setArrayShow(true);
    }
    if (visible && latest < 0.5) {
      setIndex(0);
      setVisible(false);
      setArrayShow(false);
    }
  });
  return (
    <div className="relative p-6">
      {/* Gradient */}
      <Gradient />

      {/* Navbar */}
      <div className="bg-[#fbece6] backdrop-blur-lg  sticky top-10 w-1/2 p-4 flex mx-auto rounded-4xl justify-between items-center">
        <div className="flex items-center">
          <img className="w-12 h-12" src="/logo.png" alt="Logo" />
          <p className="font-bold text-lg font-mono">ProposalAI</p>
        </div>
        <div className="flex items-center">
          <motion.div
            transition={{ type: "spring", duration: 1 }}
            animate={visible ? { x: -30 } : { x: 0 }}
            className="flex gap-5 items-center"
          >
            <motion.p className="font-semibold font-sans py-2">
              Pricing
            </motion.p>
            <motion.p className="font-semibold font-sans py-2">
              Dashboard
            </motion.p>
          </motion.div>

          <AnimatePresence>
            {visible && (
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.3 }}
                className="font-semibold font-sans text-white bg-black rounded-4xl px-4 p-2"
              >
                Join for free
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hero */}
      <div className="mt-32">
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="text-7xl text-center font-semibold font-serif"
        >
          Stop Writing Proposals.
        </div>
        <div className="text-7xl text-center font-semibold font-serif">
          Start Winning Gigs.
        </div>
        <p className="text-2xl mt-5 text-center text-[#757575]">
          Our AI crafts personalized freelance proposals in 30 seconds. Free to
          start.
        </p>

        <div className="mt-16 flex w-full justify-center gap-3">
          {/* <p className="font-semibold cursor-pointer font-sans text-white bg-black rounded-4xl px-4 p-2">
            Join for free
          </p> */}
          <p className="font-semibold text-white bg-[#608DFF] p-2 px-4 hover:bg-[#aebee6] cursor-pointer flex gap-2 items-center border-[#cbcbcb] border-1 rounded-4xl">
            <span onClick={() => navigate("/signup")}>
              Create My First Proposal For Free
            </span>
            {/* <span className="bg-[#85a5f5] w-4 h-4 flex justify-center items-center rounded-full"> */}
            <ArrowImage size={18} color="#ffffff" />
            {/* </span> */}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-26 h-[50vh] p-10 flex justify-center bg-[#f4f4f4] rounded-2xl">
        {/* mode wait means only one element can be visible at a time */}
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-serif items-center"
          >
            {index + 1} {") "}
            {array[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Masked Cursor */}
      <MaskedCursor hovered={hovered} setHovered={setHovered} />
    </div>
  );
};

export default Navbar;

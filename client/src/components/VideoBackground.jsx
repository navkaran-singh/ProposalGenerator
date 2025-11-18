import { Link } from "react-router-dom";
import videoSrc from "../../public/video.mp4";
import { motion } from "motion/react";

import StarImage from "../images/StarImage";

const VideoBackground = () => {
  return (
    // This container is the full left side of the screen.
    // It's relative so the absolute video and text are positioned within it.
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video> */}

      {/* This div holds the text content, centered on top of the video */}
      <div className="relative z-10 p-8 max-w-2xl">
        <motion.img
          animate={{ x: [0, -5, 0], y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          src="../../public/woman.png"
          className="w-80 h-w-80 absolute right-0 -top-44 opacity-50"
          alt=""
        />
        <span className="absolute left-10">
          <StarImage size={40} color="#000000" />
        </span>
        <span className="absolute left-8">
          <StarImage color="#efc66e" size={10} />
        </span>
        <span className="absolute left-16 top-14">
          <StarImage color="#efc66e" size={10} />
        </span>
        <h1 className="text-6xl mt-10 mb-8 text-black/85 font-bold leading-tight tracking-tight font-serif">
          From Blank Page to <br />{" "}
          <span className="text-[#5873f8]">Winning Proposal</span> in 30
          Seconds.
        </h1>
        <p className="text-lg text-[#757576] font-stretch-110%">
          Your next client won't wait. Create your free account and feel the
          power of an AI-crafted proposal today. No credit card needed.
        </p>
      </div>
    </div>
  );
};

export default VideoBackground;

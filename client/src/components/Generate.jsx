import React, { useState, useRef } from "react";
import Gradient from "./Gradient";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import SparklesImage from "../images/SparklesImage";
import { useEffect } from "react";
import { useAuth } from "../AuthContext";
import axios from "axios";
import ArrowPathImage from "../images/ArrowPathImage";
import CopyImage from "../images/CopyImage";
import MailImage from "../images/MailImage";
import TickImage from "../images/TickImage";

const Generate = () => {
  const { backendUser } = useAuth(); // ✅ Hook at top level

  const [description, setDescription] = useState("");
  const { currentUser } = useAuth();
  const [image, setImage] = useState();
  const [analysis, setAnalysis] = useState();
  const [user, setUser] = useState(backendUser);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // In your GeneratePage component
  const [proposalText, setProposalText] = useState("");
  const [selectedText, setSelectedText] = useState("");
  const [toolbarPosition, setToolbarPosition] = useState({
    top: 0,
    left: 0,
    visible: false,
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (currentUser && currentUser.photoURL) setImage(currentUser.photoURL);
  }, []);

  useEffect(() => {
    setUser(backendUser);
  }, [backendUser]);

  // Closes the profile bar when mouse clicks outside
  const menuRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // useEffect(() => {
  //   if (proposalText) console.log(proposalText);
  // }, [proposalText]);

  const handleDescriptionChange = async (e) => {
    setDescription(e.target.value);
    // if (e.target.value.length > 50) {
    //   try {
    //     const response = await fetch("http://localhost:3000/analyze-job", {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({ jobDesc: e.target.value }),
    //     });
    //     const data = await response.json();
    //     console.log(data);
    //     setAnalysis(data);
    //   } catch (error) {
    //     console.error("Analysis failed:", error);
    //     // Optionally set an error state
    //   } finally {
    //   }
    // }
  };

  const handleGenerate = async () => {
    console.log(user);
    // setProposalText(`
    //       Dear [Client Name or Hiring Manager],

    // I am writing to express my keen interest in the Product Designer position you have advertised, specifically for developing high-fidelity 2D concept sketches for a compact, foldable binocular tailored for active birders. Your focus on portability, functionality, and addressing the specific needs of outdoor enthusiasts aligns perfectly with my specialized expertise.

    // As an innovative outdoor gear product designer, my professional passion lies in crafting equipment that seamlessly blends performance, portability, and aesthetic appeal. You require a design that emphasizes compactness and functionality for runners; my extensive experience in creating high-fidelity concept sketches for compact and functional gear directly addresses this need. My approach consistently integrates ergonomic research and material innovation to ensure products are not only practical but also inspiring for active users. My skill set in Industrial Design, High-Fidelity Concept Sketching, and User-Centered Design is precisely what is needed to bring your vision for these specialized binoculars to life.

    // My work has consistently focused on delivering designs that are both visually compelling and rigorously tested for real-world application. For instance, my design for an **Ultra-Lightweight Hiking Backpack** achieved a 20% reduction in overall weight compared to competitors while maintaining durability, directly contributing to a 15% sales increase post-launch. More directly relevant to your project's emphasis on portability and active users, my design for a **Compact Trail Runner's Water Bottle** was lauded by athletes for its portability and usability, ultimately winning the Outdoor Gear Innovation Award. These projects demonstrate my proven ability to balance advanced functionality with extreme portability, which will be critical for your foldable binocular.

    // I am confident that my unique ability to combine artistic sketching precision with a deep understanding of outdoor user behavior will result in a binocular design that truly meets the demanding requirements of your target audience.

    // I am eager to discuss how my design philosophy and practical experience can directly contribute to the success of this exciting project. Would you be available for a brief call next week to explore this further?

    // Sincerely,

    // Navkaran
    //     `);

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:3000/generate", {
        user,
        description,
      });
      console.log(response.data);
      setProposalText(response.data.proposal);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (text) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect(); // Gets position of the highlight
      setSelectedText(text);
      setToolbarPosition({
        top: rect.top + window.scrollY - 40, // Position toolbar above selection
        left: rect.left + window.scrollX,
        visible: true,
      });
    } else {
      setToolbarPosition({ ...toolbarPosition, visible: false });
    }
  };

  const draftInGmail = () => {
    const subject = encodeURIComponent("Proposal for Your Project");
    const body = encodeURIComponent(proposalText);
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(proposalText);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="px-4">
      <Gradient signup={true} />
      <div
        className={`w-full flex border-b ${
          !proposalText ? "border-gray-300" : "border-gray-100"
        } justify-between items-center max-h-[60px]`}
      >
        <Link to={"/"}>
          <img src="/logo.png" className="w-24 h-24" alt="" />
        </Link>
        <div className="relative" ref={menuRef}>
          <p
            onClick={() => setProfileOpen((p) => !p)}
            className="cursor-pointer"
          >
            <img
              src={image ? image : "./profile.svg"}
              className="w-10 h-10 rounded-full"
              alt=""
            />
          </p>
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-lg bg-[#f4f5fe] p-1 gap-1 z-50 absolute -left-24 mt-2 w-[150px] border border-gray-100 flex flex-col"
              >
                {["Profile", "Settings", "Sign Out"].map((label, i) => (
                  <motion.p
                    key={label}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                      delay: 0.05 * i, // small stagger effect
                    }}
                    className="rounded-lg px-3 py-2 cursor-pointer hover:bg-[#e8eafd]"
                  >
                    {label}
                  </motion.p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="w-full flex">
        <div className="flex-1/2 p-4">
          <p className="font-bold text-2xl mb-3">Paste Job Description</p>
          <p className="mb-5">
            Paste the full job description below. The more detail you provide,
            the better the proposal will be.
          </p>
          <textarea
            cols={40}
            rows={16}
            value={description}
            onChange={handleDescriptionChange}
            className="w-full overflow-y-scroll scrollbar-hide p-4 rounded-xl bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
            placeholder="Paste a job description from Upwork, Linkedin, etc., here to begin..."
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.1 }}
            onClick={handleGenerate}
            className={`${
              (!description.trim() || proposalText || loading) &&
              "pointer-events-none opacity-50"
            } cursor-pointer text-white font-semibold bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] shadow-md rounded-xl flex gap-2 items-center justify-center px-6 py-2 transition-all mt-3 w-full`}
          >
            {loading && <ArrowPathImage />}
            {loading ? "Generating..." : "Generate Proposal"}
          </motion.button>
        </div>
        <div
          className={`${
            !proposalText &&
            "border-l border-gray-300 justify-center items-center"
          } flex-1/2 relative flex flex-col`}
        >
          {!loading && !proposalText && (
            <div className="flex-col gap-5">
              <p className="w-full flex items-center justify-center mb-3">
                <motion.span
                  animate={{
                    scale: [1, 1.05, 1.1, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <SparklesImage size={70} color="#7c86ff" />
                </motion.span>
              </p>
              <p className="text-xl text-center mb-2 font-semibold">
                Your next winning proposal awaits...
              </p>
              <p className="text-center">
                Paste a job description to let the magic happen ✨
              </p>
            </div>
          )}
          {loading && <div className="loading-spinner"></div>}
          {proposalText && (
            <div className="w-full h-full absolute top-0">
              <div className="h-[545px] relative rounded-lg shadow-lg outline-none focus-within:ring-2 focus-within:ring-blue-400">
                <textarea
                  cols={40}
                  rows={16}
                  value={proposalText}
                  onChange={(e) => setProposalText(e.target.value)}
                  className="p-4 font-mono text-sm h-[500px] outline-none w-full text-black overflow-y-scroll scrollbar-hide resize-none"
                />
                <span className="absolute right-4 bottom-2 text-gray-400 text-sm select-none pointer-events-none">
                  {proposalText.length} characters
                </span>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 z-10 right-2 p-1 rounded-lg flex gap-2 cursor-pointer"
                >
                  {!copied && <CopyImage color="#545454" className="w-4 h-4" />}
                  {copied && <TickImage color="#545454" className="w-h h-4" />}
                </button>
              </div>

              <div className="w-full flex gap-3 mt-5">
                <button className="p-2 rounded-lg flex gap-2 cursor-pointer text-[#545454] border-1 border-[#c9c9cb] items-center">
                  <ArrowPathImage spin={false} />
                  Regenerate
                </button>
                <button
                  className="p-2 rounded-lg flex gap-2 cursor-pointer text-white bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] items-center"
                  onClick={draftInGmail}
                >
                  <MailImage />
                  Draft In Gmail
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Generate;

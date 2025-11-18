import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import Link for navigation
import axios from "axios";
import { useAuth } from "../AuthContext";
import AnimateParty from "./AnimateParty";
import ArrowImage from "../images/ArrowImage";
import Gradient from "./Gradient";
import { AnimatePresence, motion } from "framer-motion";
import PartyImage from "../images/PartyImage";

const variants = {
  enter: (direction) => {
    return {
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 300 : -300, // Note the change here for the exit direction
      opacity: 0,
    };
  },
};

const FirstImage = ({ progress, direction }) => {
  return (
    <motion.img
      exit={{ opacity: 0 }}
      animate={{ x: [0, -5, 0], y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="w-48 h-w-48 opacity-60 absolute left-[125px] top-[200px]"
      src="../../public/hello.png"
      alt=""
    />
  );
};
const SecondImage = ({ progress, direction }) => {
  return (
    <motion.img
      exit={{ opacity: 0 }}
      animate={{ x: [0, -5, 0], y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="w-64 h-64 opacity-60 absolute right-[125px] top-[150px]"
      src="../../public/story.svg"
      alt=""
    />
  );
};
const ThirdImage = ({ progress, direction }) => {
  return (
    <motion.img
      exit={{ opacity: 0 }}
      animate={{ x: [0, -5, 0], y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="w-80 h-w-80 opacity-60 absolute left-[50px] top-[180px]"
      src="../../public/skill.svg"
      alt=""
    />
  );
};
const FourthImage = ({ progress, direction }) => {
  return (
    <motion.img
      exit={{ opacity: 0 }}
      animate={{ x: [0, -5, 0], y: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="w-64 h-w-64 opacity-60 absolute right-[50px] top-[180px]"
      src="../../public/style.png"
      alt=""
    />
  );
};

const Train = () => {
  const { backendUser } = useAuth(); // ✅ Hook at top level

  const { currentUser } = useAuth();
  const [error, setError] = useState();
  const [progress, setProgress] = useState(0);
  const [tone, setTone] = useState("Professional & Formal");
  const [fullName, setFullName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [unique, setUnique] = useState("");
  // keeping track of cards direction
  const [direction, setDirection] = useState(1);
  // tracking if going back or next
  const [track, setTrack] = useState();
  const [showParty, setShowParty] = useState(false);
  const navigate = useNavigate();

  // GEMINI
  const [skills, setSkills] = useState([]);
  const [currentSkill, setCurrentSkill] = useState("");
  const [projects, setProjects] = useState([
    { title: "", description: "", outcome: "" },
  ]);
  // --- Handlers for Skills ---
  const handleSkillChange = (e) => {
    setCurrentSkill(e.target.value);
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" && currentSkill.trim() !== "") {
      e.preventDefault(); // Prevents form submission on Enter key
      if (!skills.includes(currentSkill.trim())) {
        setSkills([...skills, currentSkill.trim()]);
      }
      setCurrentSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    setSkills(skills.filter((_, index) => index !== indexToRemove));
  };

  // --- Handlers for Projects ---
  const handleProjectChange = (index, event) => {
    const newProjects = projects.map((project, i) => {
      if (index === i) {
        return { ...project, [event.target.name]: event.target.value };
      }
      return project;
    });
    setProjects(newProjects);
  };

  const addProject = () => {
    setProjects([...projects, { title: "", description: "", outcome: "" }]);
  };

  const removeProject = (indexToRemove) => {
    setProjects(projects.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async () => {
    try {
      const fncn = async () => {
        const token = await currentUser.getIdToken();
        const data = {
          fullName,
          title,
          bio,
          skills,
          projects,
          unique,
          tone,
        };

        const response = await axios.post("http://localhost:3000/train", data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response.data);
      };
      fncn();
    } catch (error) {
      console.log(error.message);
    }
    navigate("/generate");
  };

  // GEMINI ENDS

  let name = "John Cena";
  if (currentUser) {
    if (currentUser.displayName) {
      name = currentUser.displayName.split(" ")[0].toLowerCase();
    } else if (currentUser.email) name = currentUser?.email.split("@")[0];
  }
  name = name?.at(0).toUpperCase() + name?.slice(1);

  useEffect(() => {
    // let name = currentUser
    //   ? currentUser?.displayName?.split(" ")[0].toLowerCase()
    //   : currentUser?.email
    //   ? currentUser?.email.split("@")[0]
    //   : "John Cena";
    // name = name?.at(0).toUpperCase() + name?.slice(1);

    if (currentUser) {
      if (currentUser.displayName) setFullName(currentUser.displayName);
      else if (currentUser.email) setFullName(name);
    }

    // const fncn = async () => {
    //   const token = await currentUser.getIdToken();
    //   const res = await axios.get("http://localhost:3000/fetch", {
    //     headers: {
    //       Authorization: `Bearer ${token}`,
    //     },
    //   });
    //   if (res.data && res.data.err) return console.log(res.data);
    //   navigate("/generate");
    // };
    // fncn();
  }, []);

  // Stored info about the user in context, this happens after training is complete. So if user visits training again he is redirected to generate page
  useEffect(() => {
    if (backendUser) {
      navigate("/generate");
    }
  }, [backendUser, navigate]);
  useEffect(() => {
    if (!currentUser) navigate("/signup");
  }, [currentUser, navigate]);

  useEffect(() => {
    setError();
  }, [fullName]);
  useEffect(() => {
    setError();
  }, [title]);
  useEffect(() => {
    setError();
  }, [bio]);
  useEffect(() => {
    setError();
  }, [unique]);
  useEffect(() => {
    if (skills.length > 0) setError();
  }, [skills.length]);

  useEffect(() => {
    console.log(error);
  }, [error]);
  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setShowParty(true); // Show AnimateParty 1 second after progress reaches 100
      }, 750); // 1 second delay

      return () => clearTimeout(timer); // Cleanup on unmount or when progress changes
    } else setShowParty(false);
  }, [progress]);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  const handleNext = () => {
    setError(""); // Clear previous errors
    setTrack("Next");
    // Validation logic
    if (progress === 0 && (!fullName || !title)) {
      return setError("Please fill out your name and title.");
    }
    if (progress === 25 && !bio) {
      return setError("Please tell us your professional story.");
    }
    if (progress === 50 && (!skills.length || !projects[0].title)) {
      return setError("Please add at least one skill and one project.");
    }
    if (progress === 75 && !unique) {
      return setError("Please describe what makes you unique.");
    }

    setDirection(1);
    setProgress((p) => p + 25);
  };

  const handleBack = () => {
    setError("");
    setTrack("Back");
    setDirection(-1);
    // setDirection(1);
    setProgress((p) => p - 25);
  };

  return (
    <div className="px-6 min-h-screen relative z-30">
      {showParty && <AnimateParty />}

      {progress === 0 && (
        <FirstImage progress={progress} direction={direction} />
      )}
      {progress === 25 && (
        <SecondImage progress={progress} direction={direction} />
      )}
      {progress === 50 && (
        <ThirdImage progress={progress} direction={direction} />
      )}
      {progress === 75 && (
        <FourthImage progress={progress} direction={direction} />
      )}

      <Gradient signup={true} />
      {/* --- HEADER --- */}
      <div className="text-center mt-2 mb-3">
        <p className="text-5xl font-bold font-serif mb-2">
          Welcome {name}! <br /> Let's train your AI Assistant.
        </p>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          The more your AI knows about you, the better your proposals will be.
          Let's create your winning formula.
        </p>
      </div>
      {/* --- PROGRESS BAR --- */}
      <div className="w-full max-w-2xl mx-auto">
        <div
          className={`text-center mb-2 font-semibold ${
            progress === 100 ? "text-green-600" : "text-gray-700"
          }`}
        >
          {progress}% Complete
        </div>
        <div className="bg-gray-200 h-2.5 rounded-full">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
            className={`h-2.5 rounded-full bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] ${
              progress === 100 && "from-green-400 to-green-500"
            }`}
          />
        </div>
      </div>
      {/* --- MAIN FORM CARD & ANIMATION CONTAINER --- */}
      <div className="backdrop-blur-sm border border-gray-200/50 shadow-2xl p-8 rounded-3xl mt-10 w-full max-w-xl mx-auto overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={progress}
            custom={direction}
            variants={variants} // Use the variants object
            initial="enter" // Animate from the "enter" state
            animate="center" // Animate to the "center" state
            exit="exit" // Animate to the "exit" state
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            {/* Staggering container to prevent "white flash" on inputs */}
            <motion.div
              variants={formVariants}
              initial="hidden"
              animate="visible"
            >
              {/* --- STEP 0: Name & Title --- */}
              {progress === 0 && (
                <div>
                  <motion.p
                    variants={itemVariants}
                    className="text-2xl font-bold mb-5"
                  >
                    What is your name and primary role?
                  </motion.p>
                  <motion.div variants={itemVariants} className="mb-5">
                    <label htmlFor="name" className="font-medium text-gray-700">
                      Your Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1 py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                      placeholder="e.g., Navkaran Singh"
                      required
                    />
                  </motion.div>
                  <motion.div variants={itemVariants} className="mb-5">
                    <label
                      htmlFor="title"
                      className="font-medium text-gray-700"
                    >
                      Your Professional Title
                    </label>
                    <input
                      id="title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="mt-1 py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                      placeholder="e.g., Senior Full-Stack Developer"
                      required
                    />
                  </motion.div>
                </div>
              )}

              {/* --- STEP 25: Bio --- */}
              {progress === 25 && (
                <div>
                  <motion.p
                    variants={itemVariants}
                    className="text-2xl font-bold mb-5"
                  >
                    Tell us your professional story.
                  </motion.p>
                  <motion.div variants={itemVariants} className="mb-5">
                    <label htmlFor="bio" className="font-medium text-gray-700">
                      Your Professional Bio
                    </label>
                    <textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="mt-1 py-2.5 px-3 h-[200px] rounded-lg w-full bg-[#F7FAFC] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#608DFF] resize-none"
                      placeholder="e.g., A results-driven developer..."
                      required
                    />
                  </motion.div>
                </div>
              )}

              {/* --- STEP 50: Skills & Projects --- */}
              {progress === 50 && (
                <div>
                  <motion.p
                    variants={itemVariants}
                    className="text-2xl font-bold mb-5"
                  >
                    Your Skills & Top Projects
                  </motion.p>
                  <div className="mb-5">
                    <label htmlFor="skills">Core Skills</label>
                    <input
                      id="skills"
                      className="py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                      type="text"
                      placeholder="Type a skill and press Enter (e.g., React)"
                      value={currentSkill}
                      onChange={handleSkillChange}
                      onKeyDown={handleSkillKeyDown}
                    />
                    <div className="flex flex-wrap gap-2 mt-2">
                      {skills.map((skill, index) => (
                        <div
                          key={index}
                          className="flex items-center cursor-pointer bg-indigo-100 text-indigo-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill(index)}
                            className="ml-2 text-indigo-500 cursor-pointer hover:text-indigo-800"
                          >
                            &times;
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* --- Project Examples Section --- */}
                  <div className="mb-5">
                    <label>Your Best Work (Project Examples)</label>
                    {projects.map((project, index) => (
                      <div
                        key={index}
                        className=" p-4 bg-[#dde7fc] rounded-lg mt-2 border"
                      >
                        <input
                          name="title"
                          className="py-2.5 px-3 mb-2 rounded-lg w-full bg-[#f7fafc] border focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                          type="text"
                          placeholder="Project Title (e.g., Fintech Trading Platform)"
                          value={project.title}
                          onChange={(e) => handleProjectChange(index, e)}
                        />
                        <textarea
                          name="description"
                          className="py-2.5 px-3 mb-2 rounded-lg w-full bg-[#f7fafc] border focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                          placeholder="A brief description (e.g., Led the development of a real-time dashboard.)"
                          value={project.description}
                          onChange={(e) => handleProjectChange(index, e)}
                          rows="2"
                        />
                        <textarea
                          name="outcome"
                          className="py-2.5 px-3 rounded-lg w-full bg-[#f7fafc] border focus:outline-none focus:ring-2 focus:ring-[#608DFF]"
                          placeholder="Key outcome (e.g., Increased user engagement by 25%.)"
                          value={project.outcome}
                          onChange={(e) => handleProjectChange(index, e)}
                          rows="2"
                        />
                        {projects.length > 1 && (
                          <button
                            onClick={() => removeProject(index)}
                            className="text-red-500 text-sm mt-2 cursor-pointer"
                          >
                            Remove Project
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={addProject}
                      className="mt-3 text-sm font-semibold text-[#608DFF] cursor-pointer"
                    >
                      + Add Another Project
                    </button>
                  </div>
                </div>
              )}

              {/* --- STEP 75: Style & Tone --- */}
              {progress === 75 && (
                <div>
                  <motion.p
                    variants={itemVariants}
                    className="text-2xl font-bold mb-5"
                  >
                    Define your unique style. This helps the AI match your
                    personality.
                  </motion.p>
                  <div className="mb-5">
                    <label htmlFor="unique">What makes you unique?</label>
                    <textarea
                      id="unique"
                      value={unique}
                      onChange={(e) => setUnique(e.target.value)}
                      className="py-2.5 overflow-y-scroll scrollbar-hide px-3 rounded-lg w-full bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]" // Before: p-4 rounded-xl
                      placeholder='Ex: "My ability to translate complex technical requirements into simple user experiences."'
                      required
                    />
                  </div>
                  <div className="">
                    <label className="" htmlFor="tone">
                      Preferred Tone of Voice
                    </label>

                    <div className="mt-2">
                      <label>
                        <input
                          type="radio"
                          value="Professional & Formal"
                          checked={tone === "Professional & Formal"}
                          onChange={(e) => setTone(e.target.value)}
                        />
                        Professional & Formal
                      </label>
                      <br />
                      <label>
                        <input
                          type="radio"
                          value="Confident & Direct"
                          checked={tone === "Confident & Direct"}
                          onChange={(e) => setTone(e.target.value)}
                        />
                        Confident & Direct
                      </label>
                      <br />
                      <label>
                        <input
                          type="radio"
                          value="Friendly & Approachable"
                          checked={tone === "Friendly & Approachable"}
                          onChange={(e) => setTone(e.target.value)}
                        />
                        Friendly & Approachable
                      </label>
                    </div>
                    <br />
                  </div>
                </div>
              )}

              {/* --- STEP 100: Complete --- */}
              {progress === 100 && (
                // <div className="">
                <div className="mb-5">
                  {/* <TickImage color="#33c63c" className="w-20 h-20" /> */}
                  <p className="flex items-center">
                    <PartyImage size={70} />
                    <span className="text-5xl mb-5">Training Complete!</span>
                  </p>
                  <p className="mt-2">
                    Your AI now understands your unique skills, style, and
                    professional story. It's ready to craft high-impact
                    proposals tailored specifically to you.
                  </p>

                  <p className="mt-5 mb-3 font-bold">Review Your Profile</p>

                  <div className="shadow-2xl border-gray-200 rounded-3xl flex flex-col gap-3 p-4">
                    <p>
                      <span className="font-bold">Name{": "}</span>
                      {fullName}
                    </p>
                    <p>
                      <span className="font-bold">Title{": "}</span>
                      {title}
                    </p>
                    <p>
                      <span className="font-bold">Top Skills{": "}</span>{" "}
                      {skills.join(", ")}
                    </p>
                    <p>
                      <span className="font-bold">Tone{": "}</span>
                      {tone}
                    </p>
                  </div>

                  <div className="w-full flex justify-center">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      onClick={handleSubmit}
                      className="cursor-pointer text-white font-semibold bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] shadow-md rounded-3xl flex gap-2 items-center justify-center px-6 py-2 transition-all mt-5 w-full"
                    >
                      <motion.p
                        className="cursor-pointer"
                        whileHover={{
                          paddingRight: 8,
                          transition: { duration: 0.1 },
                        }}
                      >
                        Let's Win a Gig
                      </motion.p>
                      <ArrowImage color="#ffffff" />
                    </motion.button>
                  </div>
                </div>
                // </div>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* --- CENTRALIZED NAVIGATION --- */}
        {error && (
          <p className="text-red-600 mt-1 mb-1 text-center font-medium">
            {error}
          </p>
        )}
        <div
          className={`flex w-full  ${
            progress > 0 && progress < 100 ? "justify-between" : "justify-end"
          }`}
        >
          {progress > 0 && (
            <button
              onClick={handleBack}
              className="cursor-pointer text-gray-600 font-semibold bg-gray-200 hover:bg-gray-300 rounded-lg flex gap-2 items-center px-4 py-2 transition-colors"
            >
              <ArrowImage color="#4B5563" rotate={180} />
              Go Back
            </button>
          )}

          {progress < 100 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={handleNext}
              className="cursor-pointer text-white font-semibold bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] hover:opacity-90 shadow-md rounded-lg flex gap-2 items-center px-6 py-2 transition-opacity"
            >
              Next
              <ArrowImage color="white" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Train;

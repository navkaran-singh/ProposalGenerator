import React, { useEffect, useState } from "react";
import Gradient from "./Gradient";
import { Link } from "react-router-dom";
import VideoBackground from "./VideoBackground";
import { motion } from "motion/react";
import GoogleImage from "../images/GoogleImage";

import { auth, googleProvider } from "../firebase"; // Your firebase.js file
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useAuth } from "../AuthContext";

const SignUp = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState();
  const [error, setError] = useState();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (password && confirmPassword) {
      if (password !== confirmPassword) {
        setError("Passwords don't match!");
      } else setError();
    } else setError();
  }, [password, confirmPassword]);

  useEffect(() => {
    console.log(currentUser);
    if (currentUser) window.location.href = "/train";
  }, [currentUser]);

  useEffect(() => {
    if (error?.startsWith("Email") && email) setError();
  }, [email]);

  const handleGoogleSignUp = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      console.log("Signed up with Google successfully!");
    } catch (error) {
      console.error("Error with Google sign-up:", error.message);
    }
  };

  const handleSubmit = async (e) => {
    setError();
    e.preventDefault();
    if (!email) {
      setError("Email can not be empty!");
      return;
    }
    console.log("Email:", email);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // The onAuthStateChanged listener will handle the redirect or UI update
      console.log("Account created successfully!");
    } catch (error) {
      console.error("Error creating account:", error.message);
      // You can display this error message to the user
      alert(error.message);
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-row p-2">
      <div className="flex-1 h-full rounded-2xl overflow-hidden">
        <VideoBackground />
      </div>
      <div className="md:w-[500px] h-full rounded-2xl flex-shrink-0">
        <main className="w-full flex justify-center">
          <div className="bg-white w-full rounded-2xl shadow-2xl px-8 py-6">
            {" "}
            {/* Added some vertical padding to the main container */}
            <Link
              to={"/"}
              className="flex items-center justify-center cursor-pointer -mb-4"
            >
              <img className="w-24 h-24" src="/logo.png" alt="Logo" />
            </Link>
            <Gradient signup={true} />
            <div className="text-center mb-4">
              {" "}
              {/* Before: mb-6 */}
              <h1 className="text-[#1A202C] text-2xl font-bold">
                Create Your Account
              </h1>
              <p className="text-[#718096] mt-1">
                Start generating winning proposals today
              </p>
            </div>
            <form>
              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full cursor-pointer mt-4 mb-4 p-3 rounded-xl bg-white text-[#2D3748] border border-[#E2E8F0] flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors" // Before: mt-5 mb-5 p-4
              >
                {/* ... SVG for Google Icon ... */}
                <GoogleImage />
                <p>Continue With Google</p>
              </button>

              <div className="flex gap-4 items-center mb-4">
                {" "}
                {/* Before: mb-6 */}
                <hr className="w-full" />
                <span className="text-[#718096] whitespace-nowrap text-sm">
                  {" "}
                  {/* Added text-sm for smaller font */}
                  Or continue with email
                </span>
                <hr className="w-full" />
              </div>

              <div className="space-y-3">
                {" "}
                {/* Before: space-y-4 mb-6 */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#718096] mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    className="py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]" // Before: p-4 rounded-xl
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[#718096] mb-1"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    className="py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]" // Before: p-4 rounded-xl
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-[#718096] mb-1"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    className="py-2.5 px-3 rounded-lg w-full bg-[#F7FAFC] border border-transparent focus:outline-none focus:ring-2 focus:ring-[#608DFF]" // Before: p-4 rounded-xl
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ y: 10 }}
                  animate={{ y: 0 }}
                  exit={{ x: 0 }}
                  className="text-red-400 mt-1"
                >
                  {error}
                </motion.div>
              )}

              <button
                type="submit"
                onClick={handleSubmit}
                className="w-full cursor-pointer text-center mt-4 mb-4 p-3 rounded-xl bg-gradient-to-r from-[#8A7DFF] to-[#608DFF] text-white font-semibold hover:opacity-90 transition-opacity" // Before: mb-5 p-4
              >
                Create Account
              </button>

              <p className="text-center text-sm text-[#718096]">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="font-semibold text-[#608DFF] hover:underline"
                >
                  Log In
                </a>
              </p>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SignUp;

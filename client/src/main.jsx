import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SignUp from "./components/SignUp.jsx";
import Generate from "./components/Generate.jsx";
import Train from "./components/Train.jsx";
import { AuthProvider } from "./AuthContext";

createRoot(document.getElementById("root")).render(
  <Router>
    <StrictMode>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/train" element={<Train />} />
          <Route path="/generate" element={<Generate />} />
        </Routes>
      </AuthProvider>
    </StrictMode>
  </Router>
);

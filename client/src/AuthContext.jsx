import React, { useContext, useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import axios from "axios";

const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null); // Firebase user
  const [backendUser, setBackendUser] = useState(null); // Your API's user data
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      if (user) {
        try {
          const token = await user.getIdToken();
          const res = await axios.get("http://localhost:3000/fetch", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (!res.data.err) {
            const { firebaseUid, _id, createdAt, updatedAt, ...safeData } =
              res.data;

            setBackendUser({
              ...safeData,
              firebaseUid: null,
              _id: null,
              createdAt: null,
              updatedAt: null,
            });

            console.log(
              "Across the whole website, user data stored in backend after training is:"
            );
            console.log(res.data);
          } else {
            console.log("User has not trained ai yet" + res.data);
          }
        } catch (err) {
          console.error("Error fetching backend user:", err);
        }
      } else {
        setBackendUser(null);
      }
      console.log("Across the whole website, user data stored in firebase is:");

      console.log(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser, // Firebase info
    backendUser, // API data
    setBackendUser, // optional if you want to update it from pages
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

import { createContext, useState, useEffect } from "react";
import { getCurrentUser, logoutUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ user: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await getCurrentUser(); // fetch user from backend using cookie
        setAuth({ user: data.user });
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error("Failed to fetch current user:", error);
        }
        setAuth({ user: null });
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []); // Run only once on mount

  const logout = async () => {
    try {
      await logoutUser(); // call backend to clear cookie
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setAuth({ user: null }); // clear frontend state
    }
  };
  

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
 
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (storedUser && token && token !== "undefined" && token !== "null") {
        return JSON.parse(storedUser);
      }
    } catch (err) {
      console.error("Failed to parse user from localStorage", err);
    }
    return null;
  });

  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const syncUser = () => {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (storedUser && token && token !== "undefined" && token !== "null") {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    };
    syncUser();
    window.addEventListener("storage", syncUser);
    setLoading(false);

    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const login = (data) => {
    try {
      const token = data.accessToken || data.token;
      const userData = data.user || data;

      if (token && token !== "undefined" && token !== "null" && userData) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
      } else {
        logout();
      }
    } catch (err) {
      console.error("Login failed", err);
      logout();
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

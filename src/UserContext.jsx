import React, { createContext, useState, useEffect} from "react";
import { jwtDecode } from "jwt-decode";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);


  useEffect(() => {
    const token = sessionStorage.getItem("token");
    console.log("Provera tokena u AuthProvider:", token);
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);

        if (decoded.role && decoded.role.includes("Administrator")) {
          setIsAdmin(true);
          setRole("Administrator");
        }

        console.log("Decoded user:", decoded);
        setIsAuthenticated(true);
      } catch (err) {
        console.error("Nevalidan token:", err);
        sessionStorage.removeItem("token");
      }
    }
  }, [sessionStorage.getItem("token")]);

  const login = (token) => {
    sessionStorage.setItem("token", token);
    const decoded = jwtDecode(token);
    setUser(decoded);
    setIsAuthenticated(true);

    if (decoded.role && decoded.role.includes("Administrator")) {
      setIsAdmin(true);
      setRole("Administrator");
    } else {
      setRole(decoded.role);
    }

  };

  const logout = () => {
    sessionStorage.removeItem("token");
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUser(null);
    setRole(null);
  };

  return (
    <UserContext.Provider
      value={{ isAuthenticated, user, role, isAdmin , login, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};

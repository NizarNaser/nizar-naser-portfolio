import React, { createContext, useContext, useState } from "react";
import { loginAdmin } from "../api/projects";

const AuthContext = createContext();
const STORAGE_KEY = "admin_token";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY));

  const login = async (password) => {
    const data = await loginAdmin(password);
    localStorage.setItem(STORAGE_KEY, data.token);
    setToken(data.token);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, isAuthed: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [token, setToken] = useState(localStorage.getItem("token"));

  const login = (role, token) => {
    setRole(role);
    setToken(token);
    localStorage.setItem("role", role);
    localStorage.setItem("token", token);
  };

  const logout = () => {
    localStorage.clear();
    setRole(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ role, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

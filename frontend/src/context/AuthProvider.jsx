import { useState } from "react";
import AuthContext from "./AuthContext.js";

const loggedOut = {
  token: null,
  email: null,
  firstName: null,
  isAuthenticated: false,
};

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = sessionStorage.getItem("auth");
    return saved ? JSON.parse(saved) : loggedOut;
  });

  const login = (loginData) => {
    const newAuth = { ...loginData, isAuthenticated: true };
    sessionStorage.setItem("auth", JSON.stringify(newAuth));
    setAuth(newAuth);
  };

  const logout = () => {
    sessionStorage.removeItem("auth");
    setAuth(loggedOut);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

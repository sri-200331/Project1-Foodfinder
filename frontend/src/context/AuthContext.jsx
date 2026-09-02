import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("foodfinder_user") || "null")
  );

  useEffect(() => {
    const token = localStorage.getItem("foodfinder_token");

    if (!token) return;

    api.get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
      })
      .catch(() => {
        logout();
      });
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("foodfinder_token", data.token);
    localStorage.setItem(
      "foodfinder_user",
      JSON.stringify(data.user)
    );

    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password
    });

    localStorage.setItem("foodfinder_token", data.token);
    localStorage.setItem(
      "foodfinder_user",
      JSON.stringify(data.user)
    );

    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("foodfinder_token");
    localStorage.removeItem("foodfinder_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
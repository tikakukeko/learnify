import { createContext, useContext, useMemo, useState } from "react";
import {
  clearStoredSession,
  getRegisteredUser,
  getStoredSession,
  setRegisteredUser,
  setStoredSession,
} from "../utils/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());

  const login = ({ email, password }) => {
    const registeredUser = getRegisteredUser();

    if (
      registeredUser &&
      registeredUser.email.toLowerCase() === email.toLowerCase() &&
      registeredUser.password === password
    ) {
      const session = {
        name: registeredUser.name,
        email: registeredUser.email,
        loginAt: new Date().toISOString(),
      };

      setStoredSession(session);
      setUser(session);
      return { success: true };
    }

    if (email === "demo@learnify.id" && password === "learnify123") {
      const session = {
        name: "Demo User",
        email,
        loginAt: new Date().toISOString(),
      };

      setStoredSession(session);
      setUser(session);
      return { success: true };
    }

    return {
      success: false,
      message:
        "Email atau password belum cocok. Coba akun demo demo@learnify.id / learnify123.",
    };
  };

  const register = ({ name, email, password }) => {
    const normalizedUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };

    setRegisteredUser(normalizedUser);

    return {
      success: true,
      message: "Akun berhasil dibuat. Silakan masuk untuk mulai belajar.",
    };
  };

  const logout = () => {
    clearStoredSession();
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gymfit-user")); } catch { return null; }
  });
  async function login(email, password) {
    const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("gymfit-token", data.token);
    localStorage.setItem("gymfit-user", JSON.stringify(data.user));
    setUser(data.user);
  }
  async function register(name, email, password) {
    await api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
    await login(email, password);
  }
  function logout() {
    localStorage.removeItem("gymfit-token"); localStorage.removeItem("gymfit-user"); setUser(null);
  }
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);

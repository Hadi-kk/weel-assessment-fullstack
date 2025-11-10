import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { api, authTokenStore } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => authTokenStore.get());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const token = authTokenStore.get();
      if (token) {
        try {
          const me = await api.me();
          setUser(me);
        } catch (e) {
          authTokenStore.clear();
        }
      }
      setLoading(false);
    };
    load();
  }, []);

  const login = async (email, password) => {
    const { token } = await api.login(email, password);
    authTokenStore.set(token);

    const me = await api.me();
    setUser(me);
    setToken(token);
  };

  const logout = () => {
    authTokenStore.clear();
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({ user, login, logout, loading, token }),
    [user, loading, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

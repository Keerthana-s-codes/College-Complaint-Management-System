import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProfileApi, loginApi, registerApi, updateProfileApi } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("ccms_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncProfile = async () => {
      if (!user?.token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getProfileApi(user.token);
        setUser((prev) => ({ ...prev, ...profile }));
      } catch (error) {
        localStorage.removeItem("ccms_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    syncProfile();
  }, []);

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    setUser(data);
    localStorage.setItem("ccms_user", JSON.stringify(data));
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    setUser(data);
    localStorage.setItem("ccms_user", JSON.stringify(data));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ccms_user");
  };

  const updateProfile = async (payload) => {
    if (!user?.token) {
      throw new Error("Not signed in");
    }
    const data = await updateProfileApi(payload, user.token);
    setUser((prev) => {
      const next = { ...prev, ...data, token: prev.token };
      localStorage.setItem("ccms_user", JSON.stringify(next));
      return next;
    });
    return data;
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      updateProfile
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

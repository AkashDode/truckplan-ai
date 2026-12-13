
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import authApi from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => authApi.getToken());

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("truckplan_user");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("truckplan_user");
      return null;
    }
  });

  const login = useCallback(async (credentials) => {
    const response = await authApi.login(credentials);
    const receivedToken = response.token;

    if (!receivedToken) {
      throw new Error("Authentication token was not returned by the server.");
    }

    const userData = {
      userId: response.userId,
      username: response.username,
      email: response.email,
      companyId: response.companyId,
      companyName: response.companyName,
      role: response.role,
    };

    authApi.saveToken(receivedToken);
    localStorage.setItem("truckplan_user", JSON.stringify(userData));

    setToken(receivedToken);
    setUser(userData);

    return response;
  }, []);

  const register = useCallback(async (userData) => {
    const response = await authApi.register(userData);

    if (response.token) {
      const registeredUser = {
        userId: response.userId,
        username: response.username,
        email: response.email,
        companyId: response.companyId,
        companyName: response.companyName,
        role: response.role,
      };

      authApi.saveToken(response.token);
      localStorage.setItem(
        "truckplan_user",
        JSON.stringify(registeredUser)
      );

      setToken(response.token);
      setUser(registeredUser);
    }

    return response;
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((currentUser) => {
      if (!currentUser) return currentUser;

      const updatedUser = {
        ...currentUser,
        ...updates,
      };

      localStorage.setItem(
        "truckplan_user",
        JSON.stringify(updatedUser)
      );

      return updatedUser;
    });
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    localStorage.removeItem("truckplan_user");

    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      register,
      updateUser,
      logout,
    }),
    [token, user, login, register, updateUser, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth"; // adjust to your backend

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("glimmershop_token") || sessionStorage.getItem("glimmershop_token")
  );
  const [loading, setLoading] = useState(true);

  // 🔹 Verify token whenever it changes
  useEffect(() => {
    if (token) verifyToken(token);
    else setLoading(false);
  }, [token]);

  // 🔵 Register new user
  const register = async (userData) => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${API_URL}/register`, userData);

      if (data.user && data.tokens?.accessToken) {
        const accessToken = data.tokens.accessToken;

        setUser(data.user);
        setToken(accessToken);
        localStorage.setItem("glimmershop_token", accessToken);

        return { success: true };
      }

      return { success: false, error: "Registration failed" };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Registration failed",
      };
    } finally {
      setLoading(false);
    }
  };

  // 🔵 Login existing user
  const login = async (credentials, rememberMe = false) => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${API_URL}/login`, credentials);

      if (data.user && data.tokens?.accessToken) {
        const accessToken = data.tokens.accessToken;

        setUser(data.user);
        setToken(accessToken);

        if (rememberMe) {
          localStorage.setItem("glimmershop_token", accessToken);
          sessionStorage.removeItem("glimmershop_token");
        } else {
          sessionStorage.setItem("glimmershop_token", accessToken);
          localStorage.removeItem("glimmershop_token");
        }

        return { success: true };
      }

      return { success: false, error: "Login failed: no user returned" };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  // 🔶 Verify stored token
  const verifyToken = async (currentToken) => {
    try {
      const { data } = await axios.get(`${API_URL}/verify`, {
        headers: { Authorization: `Bearer ${currentToken}` },
      });

      if (data.user) setUser(data.user);
      else logout();
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  // 🔴 Logout user
  const logout = async () => {
    try {
      if (token) {
        await axios.post(
          `${API_URL}/logout`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
    } catch (error) {
      console.warn("Logout error:", error.message);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem("glimmershop_token");
      sessionStorage.removeItem("glimmershop_token");
    }
  };

  const value = {
    user,
    token,
    register,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

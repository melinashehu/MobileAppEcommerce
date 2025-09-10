import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosInstance from "@/api/axiosInstance";
import type { LoginFormValues, RegisterFormValues, User } from "@/types/types";

interface AuthContextProps {
  login: (data: LoginFormValues) => Promise<void>;
  registerUser: (data: RegisterFormValues) => Promise<User>;
  logout: () => Promise<void>;
  user: User | null;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextProps>(
  {} as AuthContextProps
);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (data: LoginFormValues) => {
    try {
      const response = await axiosInstance.post<{ token: string }>(
        "/authentication/login",
        data
      );

      const token = response?.data?.token;
      if (!token || typeof token !== "string") {
        throw new Error("Token not received. Invalid login response.");
      }

      console.log(" Token received:", token);
      await AsyncStorage.setItem("token", token);

      await fetchCurrentUser();
    } catch (error: any) {
      console.error("Login failed:", error);
      if (error?.response?.status === 401) {
        throw new Error("Invalid username or password.");
      }
      throw new Error("Login failed. Please try again.");
    }
  };
  const registerUser = async (data: RegisterFormValues): Promise<any> => {
    try {
      const response = await axiosInstance.post<any>(
        "/authentication/register",
        data
      );

      if (!response.data.status) {
        throw new Error(response.data.message || "Registration failed");
      }

      console.log("Registration successful:", response.data);
      return response.data;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  };

  const fetchCurrentUser = async () => {
    const token = await AsyncStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      console.log("Fetching current user with token:", token);
      const response = await axiosInstance.get<User>("/authentication/user", {
        headers: {
          token: token,
        },
      });
      console.log("User fetched:", response.data);
      setUser(response.data);
    } catch (error) {
      await AsyncStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{ login, registerUser, logout, user, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

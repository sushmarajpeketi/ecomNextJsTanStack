"use client";

import React, { createContext, useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";

import { ChildrenType } from "../_types/childrenType";
import { UserType } from "../_types/user";
import { UserContextType } from "../_types/userContextType";

import axiosapi from "../_lib/AxiosInstance";

export const userContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: ChildrenType) => {
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<UserType | null>(null);

  const logout = async () => {
    try {
      await axiosapi.get("/users/logout");
    } catch (e) {
    } finally {
      setUser(null);
      router.push("/sign-in");
    }
  };

  useEffect(() => {
    const interceptor = axiosapi.interceptors.response.use(
      (res) => res,
      (err: unknown) => {
        if (axios.isAxiosError(err)) {
          const aErr = err as AxiosError;
          if (aErr.response?.status === 401) {
            console.log("Session expired or not logged in.");
            setUser(null);
            setLoading(false);
            router.push("/sign-in");
          }
        }
        return Promise.reject(err); //If you return nothing inside error handler → axios treats it like a resolved promise, meaning no error is thrown.
      }
    );

    return () => {
      axiosapi.interceptors.response.eject(interceptor);
    };
  }, [router]);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await axiosapi.get<UserType>("/users/user-info");
      console.log("user in userProvider",res.data)
      setUser(res.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const aErr = err as AxiosError;
        if (aErr.response?.status === 401) {
          setUser(null);
        } else {
          console.error(
            "Fetch user failed:",
            aErr.response?.data ?? aErr.message
          );
        }
      } else {
        console.error("Fetch user failed (non-axios error):", err);
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <userContext.Provider value={{ user, setUser, fetchUser, loading, logout }}>
      {children}
    </userContext.Provider>
  );
};

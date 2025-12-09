"use client"

import { useContext } from "react";
import { userContext } from "./UserProvider";

export const useUser = () => {
  const ctx = useContext(userContext);
  return ctx;
};

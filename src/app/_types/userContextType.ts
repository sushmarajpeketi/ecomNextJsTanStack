import React, { createContext, Dispatch, SetStateAction } from "react";
import { UserType } from "../_types/user";

export type UserContextType = {
  user: UserType | null;
  setUser: Dispatch<SetStateAction<UserType | null>>;
  fetchUser: () => Promise<void>;
  loading: boolean;
  logout: () => Promise<void>;
};



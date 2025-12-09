import { UserType } from "./user";
import React, { createContext, Dispatch, SetStateAction } from "react";

export type UserTableType = {
  user: UserType | null;
  users: Array<UserType>;
  page: number;
  rowsPerPage: number;
  rowsPerPageSetter: Dispatch<SetStateAction<number>>;
  pageSetter: Dispatch<SetStateAction<number>>;
  length: number;
  onDelete: (id: string) => Promise<void>
};

export type rowType = {
  id: string;
  username: string;
  email: string;
  mobile: string | null;
  role: string | null;
  createdAt: string;
  status: boolean;
 
};

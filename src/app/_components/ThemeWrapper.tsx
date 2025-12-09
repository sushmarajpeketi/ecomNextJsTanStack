"use client"

import theme from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";


import { ChildrenType } from "../_types/childrenType";
const ThemeWrapper = ({children}:ChildrenType) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeWrapper;

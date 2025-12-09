"use client"
import { useMediaQuery } from "@mui/material";
import { Theme, useTheme } from "@mui/material/styles";

export const useBreakPoints = () => {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true });
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"), { noSsr: true });
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });

  return { isMobile, isTablet, isDesktop };
};

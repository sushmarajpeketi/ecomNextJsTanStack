"use client";

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import Link from "./Link";

import { Avatar, IconButton, Drawer } from "@mui/material";

import { useContext } from "react";
import { userContext } from "../_context/UserProvider";
import UserProfile from "./UserProfile";

import { useBreakPoints } from "./../_responsive/useBreakPoints";

const Navbar = () => {
  const context = useContext(userContext);
  const user = context?.user;

  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const closeDrawer = () => {
    setOpen(false);
  };

  return (
    <Box
      component="nav"
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        margin: "auto",
      }}
    >
      <Typography variant="h6" fontWeight={600}>
        E-Commerce Admin
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        {!user ? (
          <Button
            component={Link}
            href="/sign-in"
            variant="contained"
            color="primary"
            size="small"
            sx={{
              border: "none",
              fontSize: "20px",
            }}
          >
            Sign In
          </Button>
        ) : (
          <>
            <IconButton onClick={toggleDrawer(true)}>
              <Avatar
                sx={{ width: 60, height: 60 }}
                src={user?.image ?? undefined}
              >
                {user?.username[0].toUpperCase()}
              </Avatar>
            </IconButton>
            <Drawer
              open={open}
              onClose={toggleDrawer(false)}
              anchor="right"
              sx={{ position: "relative" }}
            >
              <UserProfile
                open={open}
                toggleDrawer={toggleDrawer}
                onClose={closeDrawer}
              />
            </Drawer>
          </>
        )}
      </Box>
    </Box>
  );
};

export default Navbar;

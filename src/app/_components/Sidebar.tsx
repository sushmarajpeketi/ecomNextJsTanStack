"use client";

import React, { useContext, useState, useEffect } from "react";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useRouter, usePathname } from "next/navigation";
import icons from "../_lib/icons";
import { userContext } from "../_context/UserProvider";

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const cxt = useContext(userContext);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = [
    {
      label: "Dashboard",
      key: "dashboard",
      path: "/dashboard",
      iconKey: "dashboard",
    },
    { label: "Users", key: "users", path: "/users", iconKey: "users" },
    {
      label: "Products",
      key: "products",
      path: "/products",
      iconKey: "products",
    },
    {
      label: "Categories",
      key: "categories",
      path: "/categories",
      iconKey: "categories",
    },
    {
      label: "Roles & Permissions",
      key: "roles",
      path: "/roles",
      iconKey: "roles",
    },
  ];

  useEffect(() => {
    const idx = items.findIndex((it) => it.path === pathname);
    if (idx !== -1 && idx !== selectedIndex) {
      setSelectedIndex(idx);
    } else if (idx === -1 && selectedIndex !== 0) {
      setSelectedIndex(0);
    }
  }, [pathname, items, selectedIndex]);

  const renderIcon = (iconKey: any) => icons[iconKey] || icons.fallBackIcon;
  const user = cxt?.user;
  if (!user) return null;

  return (
    <Box
      width="100px"
      sx={{
        backgroundColor: "background.default",
        overflowY: "auto",
        overflowX: "hidden",
        msOverflowStyle: "none",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { width: 0, height: 0 },
        "&::-webkit-scrollbar-thumb": { background: "transparent" },
      }}
    >
      <Box
        sx={{
          width: "90px",
          minWidth: 65,
          height: "100vh",
          bgcolor: "background.default",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 2,
        }}
      >
        <List
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 1,
            "& .MuiListItemButton-root": {
              display: "flex",
              flexDirection: "column",
              py: 1.5,
              borderRadius: 2,
              position: "relative",
              color: "#ddd",
            },
            "& .MuiListItemIcon-root": { minWidth: "unset" },
            "& svg": { fontSize: "22px" },
            "& .MuiTypography-root": { fontSize: "11px", marginTop: "4px" },
          }}
        >
          {items.map((item, i) => (
            <ListItemButton
              key={item.key}
              selected={selectedIndex === i}
              onClick={() => router.push(item.path)}
              sx={{
                display: "flex",
                flexDirection: "column",
                py: 1.5,
                position: "relative",
                color: "#ddd",
                "&.Mui-selected": {
                  bgcolor: "#747070ff",
                  color: "text.primary",
                },
                "&.Mui-selected:hover":{
                  bgcolor: "#969393ff",
                  color: "text.primary"
                }
              }}
            >
              <ListItemIcon sx={{ color: "white" }}>
                {renderIcon(item.iconKey)}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                sx={{
                  "& .MuiTypography-root": {
                    fontSize: "11px",
                    marginTop: "4px",
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default Sidebar;

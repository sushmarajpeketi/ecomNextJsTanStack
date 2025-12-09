import * as React from "react";
import Box from "@mui/material/Box";

import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import icons from "../_lib/icons";
import { useRouter, usePathname } from "next/navigation";
import { userContext } from "../_context/UserProvider";
import { useContext } from "react";
import { Typography } from "@mui/material";

export default function SideDrawer({
  open,
  toggleDrawer,
  onClose,
}: {
  open: boolean;
  toggleDrawer: (newOpen: boolean) => () => void;
  onClose: () => void;
}) {
  const renderIcon = (iconKey: any) => icons[iconKey] || icons.fallBackIcon;
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const cxt = useContext(userContext);

  const [selectedIndex, setSelectedIndex] = React.useState(0);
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
  React.useEffect(() => {
    const idx = items.findIndex((it) => it.path === pathname);
    if (idx !== -1 && idx !== selectedIndex) {
      setSelectedIndex(idx);
    } else if (idx === -1 && selectedIndex !== 0) {
      setSelectedIndex(0);
    }
  }, [pathname, items, selectedIndex]);

  return (
    <Box
      sx={{
        width: 250,
        backgroundColor: "primary.main",
        minHeight: "100dvh",
        margin: "auto",
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <Box
        sx={{
          height: 78,
          width: 250,
          margin: "auto",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(87, 87, 109, 0.27)"
        }}
      >
        <Typography variant="h5" color="text.main">
          Menu
        </Typography>
      </Box>

      <List>
        {items.map((key, i) => (
          <ListItem key={key.key} disablePadding>
            <ListItemButton
            sx={{
                
                "&.Mui-selected": {
                  bgcolor: "#747070ff",
                  color: "text.primary",
                },
                "&.Mui-selected:hover":{
                  bgcolor: "#969393ff",
                  color: "text.primary"
                }
              }}
              selected={selectedIndex === i}
              onClick={() => router.push(key.path)}
            >
              <ListItemIcon>{renderIcon(key.iconKey)}</ListItemIcon>
              <ListItemText primary={key.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

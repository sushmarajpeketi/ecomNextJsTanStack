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
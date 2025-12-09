"use client";
import React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { UserType } from "../_types/user";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { IconButton } from "@mui/material";
import { useRouter } from "next/navigation";
import { useBreakPoints } from "../_responsive/useBreakPoints";
import { maxSize } from "zod";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));
const UserCardsContainer = ({
  users,
  user: globalUser,
}: {
  users: UserType[];
  user: UserType | null;
}) => {
  const router = useRouter();
  const { isMobile, isTablet, isDesktop } = useBreakPoints();
  const [confirmDelete, setConfirmDelete] = React.useState({
    open: false,
    id: "",
    loading: false,
  });
  const askDelete = (id: string) =>
    setConfirmDelete({ open: true, id, loading: false });
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid
        container
        spacing={{ xs: 1, sm: 1, md: 2 }}
        columns={{ xs: 1, sm: 4, md: 6 }}
        sx={{ display: "flex" }}
      >
        {users.map((user, index) => (
          <Grid key={index} size={{ xs: 1, sm: 2, md: 3 }}sx={{ display: "flex" }} >
            <Box sx={{ flex: 1,display:"flex",flexWrap:{sm:"wrap"},justifyContent:{xs:"center",sm:"center"} }}>
              <Card
                sx={{
                  width:{xs:"100%",sm:"100%"},
                  height: {xs:"100%",sm:"100%"},
                  display: "flex",
                  flexDirection: "column",maxWidth:"280px",maxHeight:"280px"
                }}
              >
                <CardContent  sx={{ flexGrow: 1,height:"80%",alignContent:"center" }}>
                  <Typography variant="h6" color="text.secondary">
                    {user.username.toLocaleUpperCase()}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {user.email}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.mobile}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {user.role || "No role"}
                  </Typography>
                </CardContent>
                <CardActions sx={{ height:"20%"}}>
                  {globalUser?.permissions["users"].includes("write") ? (
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => router.push(`/users/edit/${user.id}`)}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                  ) : null}

                  {globalUser?.role === "superadmin" &&
                  globalUser?.permissions["users"].includes("delete") ? (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => askDelete(user.id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                </CardActions>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UserCardsContainer;

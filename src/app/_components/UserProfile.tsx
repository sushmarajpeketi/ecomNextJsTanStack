import React, { ChangeEvent } from "react";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import CloseIcon from "@mui/icons-material/Close";
import { Avatar, IconButton, ButtonBase, Typography } from "@mui/material";
import { useContext, useState } from "react";
import { userContext } from "../_context/UserProvider";
import { useRouter } from "next/navigation";
import EditIcon from "@mui/icons-material/Edit";
import { isAxiosError } from "axios";
import axiosapi from "../_lib/AxiosInstance";
import { showToast as toast,SUCCESS,ERROR} from "../_lib/customToasts";

type ToggleDrawer = (
  open: boolean
) => (event: React.KeyboardEvent | React.MouseEvent) => void;

const UserProfile = ({
  open,
  toggleDrawer,
  onClose,
}: {
  open: boolean;
  toggleDrawer: ToggleDrawer;
  onClose: () => void;
}) => {
  const cntxt = useContext(userContext);

  const user = cntxt?.user;
  const setUser = cntxt?.setUser;
  const fetchUser = cntxt?.fetchUser;

  const [avatarSrc, setAvatarSrc] = useState<string | ArrayBuffer | null>(
    user?.image || null
  );
  let router = useRouter();

  const handleAvatarChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader?.result);
      };
      reader.readAsDataURL(file);
      const formData = new FormData();
      formData.append("avatar", file);

      try {
        const res = await axiosapi.post("/users/upload-avatar", formData);

        toast(SUCCESS, res.data.message);
      } catch (error) {
        if (isAxiosError(error)) {
          toast(ERROR, error?.response?.data?.error || error.message);
        }
        console.log("Upload failed:", error);
      }
      return;
    }
  };

  const logoutButtonHandler = async () => {
    try {
      let res = await axiosapi("/users/logout", {
        withCredentials: true,
      });
      if (setUser) setUser(null);
      toggleDrawer(open);
      router.push("/sign-in");
      toast("success", res?.data?.message);
      return;
    } catch (e) {
      if (isAxiosError(e))
        toast("error", e?.response?.data?.error || e?.message);
    }
  };
  return (
    <Box
      maxWidth="350px"
      sx={{
        width: { xs: "250px", sm: "280px", md: "300" },
        overflow: "hidden",
      }}
      role="presentation"
    >
      <Box
        component="div"
        sx={{
          height: "75px",
          bgcolor: "primary.main",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            marginLeft: "20px",
            fontSize: 20,
            fontWeight: 600,
            color: "white",
          }}
          variant="h6"
          // fontWeight="bold"
        >
          User Profile
        </Typography>

        <IconButton
          onClick={() => {
            onClose();
            if (fetchUser) fetchUser();
          }}
        >
          <CloseIcon sx={{ color: "white" }} />
        </IconButton>
      </Box>
      <Divider />
      <Box
        alignContent="center"
        textAlign="center"
        margin="auto"
        width="50%"
        marginTop="50px"
      >
        <ButtonBase
          component="label"
          role={undefined}
          tabIndex={-1}
          aria-label="Avatar image"
          sx={{
            width: 120,
            height: 120,
            borderRadius: "40px",
            "&:has(:focus-visible)": {
              outline: "2px solid",
              outlineOffset: "2px",
            },
            // marginTop: "40px",
            // marginLeft: "80px",
          }}
        >
          <Avatar
            sx={{
              width: 120,
              height: 120,
              position: "relative",
              cursor: "pointer",
            }}
            alt="Upload new avatar"
            src={typeof avatarSrc === "string" ? avatarSrc : undefined}
          >
            {!avatarSrc && user?.username[0]?.toUpperCase()}
          </Avatar>
          <EditIcon
            style={{
              position: "absolute",
              zIndex: 1,
              bottom: 0,
              right: 7,
              backgroundColor: "gray",
              color: "white",
              borderRadius: "50%",
            }}
          />

          <input
            type="file"
            accept="image/*"
            style={{
              border: 0,
              clip: "rect(0 0 0 0)",
              height: "1px",
              margin: "-1px",
              overflow: "hidden",
              padding: 0,
              position: "absolute",
              whiteSpace: "nowrap",
              width: "1px",
            }}
            onChange={handleAvatarChange}
          />
        </ButtonBase>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          margin: "auto",
          mb: 2,
          display: "grid",
          gridTemplateAreas:
            "'myArea1 myArea2 ' 'myArea3 myArea4' 'myArea5 myArea6' 'myArea7 myArea8'",
          columnGap: 1,
          alignItems: "center",
          marginTop: "30px",
          width: "80%",
          alignContent: "cnter",
        }}
      >
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea1",
            color: "primary.main",
            textAlign: "center",
          }}
          variant="body1"
          fontWeight="bold"
        >
          Name:
        </Typography>

        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea2",
            justifySelf: "start",
            color: "gray",
            textAlign: "center",
          }}
          variant="body2"
          color="text.secondary"
        >
          {user?.username}
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea3",
            color: "black",
          }}
          variant="body1"
          fontWeight="bold"
        >
          Email:
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea4",
            justifySelf: "start",
            color: "gray",
          }}
          variant="body2"
          color="text.secondary"
        >
          {user?.email}
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea5",
            color: "black",
          }}
          variant="body1"
          fontWeight="bold"
        >
          Mobile:
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea6",
            justifySelf: "start",
            color: "gray",
          }}
          variant="body2"
          color="text.secondary"
        >
          {user?.mobile}
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea7",
            color: "black",
          }}
          variant="body1"
          fontWeight="bold"
        >
          Role:
        </Typography>
        <Typography
          sx={{
            display: "inline",
            gridArea: "myArea8",
            justifySelf: "start",
            color: "gray",
          }}
          variant="body2"
          color="text.secondary"
        >
          {user?.role}
        </Typography>
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          mb: 2,
          gap: 2,
        }}
      >
        <Button
          sx={{
            // color: "black",
            "&:hover": {
              borderColor: "rgba(87, 159, 179, 0.1)",
              backgroundColor: "rgba(30, 31, 31, 0.5)",
            },
          }}
          variant="contained"
        >
          Change Password
        </Button>
        <Button
          sx={{
            // color: "black",

            "&:hover": {
              borderColor: "rgba(87, 159, 179, 0.1)",
              backgroundColor: "rgba(30, 31, 31, 0.5)",
            },
          }}
          onClick={logoutButtonHandler}
          variant="contained"
        >
          Logout &nbsp; <LogoutRoundedIcon />
        </Button>
      </Box>
    </Box>
  );
};

export default UserProfile;

"use client";

import { useState, useContext, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import type { ZodString } from "zod";
import { z } from "zod";
import { showToast as toast, SUCCESS, ERROR } from "../_lib/customToasts";
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
} from "@mui/material";

import { userContext } from "../_context/UserProvider";
import axiosapi from "../_lib/AxiosInstance";

const Signin = () => {
  const cxt = useContext(userContext);
  const loading = cxt?.loading;
  const globalUser = cxt?.user;
  const setGlobalUser = cxt?.setUser;

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState({ email: "", password: "" });
  const [isError, setIsError] = useState({ email: false, password: false });

  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (globalUser) {
      router.replace("/dashboard");
    }
  }, [globalUser, loading, router]);
 
  if (loading || globalUser) return null;

  const emailSchema = z.string().email("Invalid email address");
  const passwordSchema = z
    .string()
    .min(4, "Password must be at least 4 characters");

  const focusHandler = (name: string) => {
    if (name === "password" && !form.email) {
      setError((prev) => ({ ...prev, email: "Required field" }));
      setIsError((prev) => ({ ...prev, email: true }));
    }
    if (name === "password" && !form.password) {
      setError((prev) => ({ ...prev, password: "Required field" }));
      setIsError((prev) => ({ ...prev, password: true }));
    }
  };

  const changeHandler = (name: string, val: string, schema: ZodString) => {
    const v = val.trim();
    setForm((s) => ({ ...s, [name]: v }));
    const validation = schema.safeParse(v);
    if (!validation.success) {
      setError((e) => ({ ...e, [name]: validation.error.issues[0].message }));
      setIsError((ie) => ({ ...ie, [name]: true }));
    } else {
      setError((e) => ({ ...e, [name]: "" }));
      setIsError((ie) => ({ ...ie, [name]: false }));
    }
  };

  const submitHandler = async (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault?.();

    if (!form.email) {
      setError((prev) => ({ ...prev, email: "Required field" }));
      setIsError((prev) => ({ ...prev, email: true }));
      return;
    }
    if (!form.password) {
      setError((prev) => ({ ...prev, password: "Required field" }));
      setIsError((prev) => ({ ...prev, password: true }));
      return;
    }

    try {
      const res = await axiosapi.post("/users/sign-in", form);
      toast(SUCCESS, res.data.message || "Signed in");

      const userDetails = await axiosapi.get("/users/user-info");
      if (setGlobalUser) {
        setGlobalUser({
          username: userDetails.data.username,
          email: userDetails.data.email,
          id: userDetails.data.id,
          role: userDetails.data.role,
          mobile: userDetails.data.mobile,
          image: userDetails.data.image,
          permissions: userDetails.data.permissions,
        });
      }

      router.push("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const backendMsg =
          err.response?.data?.error || err.response?.data?.message;
        toast(ERROR, backendMsg || err.message || "Sign-in failed");
      } else if (err instanceof Error) {
        toast(ERROR, err.message);
      } else {
        toast(ERROR, "Something went wrong");
      }
    }
  };

  const disabled =
    Object.values(isError).some(Boolean) ||
    !form.email.trim() ||
    !form.password.trim();

  return (
    <Container
      sx={{
        display: "grid",
        placeItems: "center",
        height: "100%",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Paper
        component="form"
        onSubmit={submitHandler}
        sx={{
          p: 3,
          maxWidth:"500px",
          width: { xs: "90%", md: "70%" },
          height: { lg: "350px", md: "320px", sm: "300px", xs: "300px" },
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{ mb: 1, color: "text.secondary" }}
        >
          Sign In
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Welcome back. Enter your credentials.
        </Typography>

        <Stack spacing={3} alignItems="stretch" minHeight="md">
          <TextField
            name="email"
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              changeHandler("email", e.target.value, emailSchema)
            }
            error={isError.email}
            helperText={error.email}
            onFocus={(e) => focusHandler(e.target.name)}
            fullWidth
          />
          <TextField
            name="password"
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) =>
              changeHandler("password", e.target.value, passwordSchema)
            }
            error={isError.password}
            helperText={error.password}
            onFocus={(e) => focusHandler(e.target.name)}
            fullWidth
          />

          <Button type="submit" disabled={disabled}>
            Sign In
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Signin;

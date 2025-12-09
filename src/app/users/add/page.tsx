"use client";
import { SelectChangeEvent } from "@mui/material/Select";

import React, {  useEffect, useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Snackbar,
  Alert,
  Divider,
  FormControlLabel,
  Switch,
} from "@mui/material";
import axios, { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import PageHeader from "../../_components/PageHeader";
import axiosapi from "@/app/_lib/AxiosInstance";
import { showToast as toast, ERROR, SUCCESS } from "@/app/_lib/customToasts";
import { RolesType } from "@/app/_types/RolesType";

const CREATE_USER_URL = `/users/employee/create`;

type validatorsType = {
  username: (v: string) => string;
  email: (v: string) => string;
  password: (v: string) => string;
  mobile: (v: string) => string;
  role: (v: string) => string;
};

const validators = {
  username: (v: string) =>
    !v
      ? "Username is required"
      : v.trim().length < 3
      ? "At least 3 characters"
      : "",
  email: (v: string) =>
    !v
      ? "Email is required"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? "Enter a valid email"
      : "",
  password: (v: string) =>
    !v ? "Password is required" : v.length < 4 ? "At least 4 characters" : "",
  mobile: (v: string) =>
    !v
      ? "Mobile is required"
      : !/^\d{10}$/.test(String(v).trim())
      ? "Enter 10 digits"
      : "",
  role: (v: string) => (!v ? "Role is required" : ""),
} as validatorsType;

const AddUser = () => {
  const router = useRouter();
  const [roles, setRoles] = useState<Array<RolesType>>([]);
  const [touched, setTouched] = useState<touchedType | {}>({});
  const [submitting, setSubmitting] = useState(false);

  type touchedType = {
    [k in keyof validatorsType]: boolean;
  } & {
    status: boolean;
  };

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    mobile: "",
    role: "",
    status: true,
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosapi.get(`/roles?rows=100`, {
          withCredentials: true,
        });
        const list = res?.data?.data ?? [];
        setRoles(Array.isArray(list) ? list : []);
      } catch (err) {
        if (isAxiosError(err)) {
          toast(ERROR, err?.response?.data?.error);
        }
      }
    })();
  }, []);

  const handleChange = (e: SelectChangeEvent<string> | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, status: e.target.checked }));
  const markTouched = (name: string) =>
    setTouched((t) => ({ ...t, [name]: true }));

  const fieldError = (name: keyof validatorsType) => {
    const fn = validators[name];
    return fn ? fn(form[name]) : "";
  };

  type accumlatorType = {
    [k in keyof validatorsType]?: ReturnType<validatorsType[k]>;
  };

  const errors = useMemo(() => {
    // const keys = Object.keys(validators) as Array<keyof validatorsType>;

    let keys = Object.keys(validators) as (keyof validatorsType)[];
    const result = keys.reduce<accumlatorType>((acc, k) => {
      acc[k] = validators[k](form[k]);
      return acc;
    }, {} as accumlatorType);
    return result;
  }, [form]);

  const isValid = useMemo(
    () => Object.values(errors).every((e) => !e),
    [errors]
  );

  type handleSubmitType = {
    [k in keyof validatorsType]?: boolean;
  };
  const handleSubmit = async () => {
    setTouched(
      (
        Object.keys(validators) as Array<keyof validatorsType>
      ).reduce<touchedType>((acc, k) => {
        acc[k] = true;
        return acc;
      }, {} as touchedType)
    );

    if (!isValid) {
      toast(ERROR, "Please fix the highlighted errors.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        username: form.username.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        mobile: String(form.mobile).trim(),
        role: form.role,
        status: !!form.status, // ✅ send status
      };

      await axiosapi.post(CREATE_USER_URL, payload,);

      toast(SUCCESS, "User added successfully!");
      setTimeout(() => router.push("/users"), 500);
    } catch (err) {
      if (isAxiosError(err)) {
        toast(ERROR, err?.response?.data?.error || "Failed to add user");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const crumbs = [{ label: "Users", to: "/users" }, { label: "Add User" }];

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        fontSize: "0.85rem",
      }}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 2,
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
          px: 2,
          py: 0.75,
        }}
      >
        <PageHeader crumbs={crumbs} />
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <Card sx={{ width: "90%", p: 2, marginTop: "30px" }}>
            <CardContent
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                User Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 3,
                }}
              >
                <Box>
                  {"username" in touched && touched.username && fieldError("username") ? (
                    <Typography variant="caption" color="error">
                      {fieldError("username")}
                    </Typography>
                  ) : (
                    <Typography variant="caption" sx={{ visibility: "hidden" }}>
                      placeholder
                    </Typography>
                  )}
                  <TextField
                    label="Name"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    onBlur={() => markTouched("username")}
                    error={Boolean("username" in touched && touched.username && fieldError("username"))}
                    fullWidth
                    size="medium"
                  />
                </Box>

                <Box>
                  {"email" in touched && touched.email && fieldError("email") ? (
                    <Typography variant="caption" color="error">
                      {fieldError("email")}
                    </Typography>
                  ) : (
                    <Typography variant="caption" sx={{ visibility: "hidden" }}>
                      placeholder
                    </Typography>
                  )}
                  <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={() => markTouched("email")}
                    error={Boolean("email" in touched && touched.email && fieldError("email"))}
                    fullWidth
                    size="medium"
                  />
                </Box>

                <Box>
                  {"password" in touched && touched.password && fieldError("password") ? (
                    <Typography variant="caption" color="error">
                      {fieldError("password")}
                    </Typography>
                  ) : (
                    <Typography variant="caption" sx={{ visibility: "hidden" }}>
                      placeholder
                    </Typography>
                  )}
                  <TextField
                    label="Password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    onBlur={() => markTouched("password")}
                    error={Boolean("password" in touched && touched.password && fieldError("password"))}
                    fullWidth
                    size="medium"
                  />
                </Box>

                <Box>
                  {"mobile" in touched && touched.mobile && fieldError("mobile") ? (
                    <Typography variant="caption" color="error">
                      {fieldError("mobile")}
                    </Typography>
                  ) : (
                    <Typography variant="caption" sx={{ visibility: "hidden" }}>
                      placeholder
                    </Typography>
                  )}
                  <TextField
                    label="Mobile"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    onBlur={() => markTouched("mobile")}
                    error={Boolean("mobile" in touched && touched.mobile && fieldError("mobile"))}
                    fullWidth
                    size="medium"
                  />
                </Box>

                <Box>
                  {"role" in touched && touched.role && fieldError("role") ? (
                    <Typography variant="caption" color="error">
                      {fieldError("role")}
                    </Typography>
                  ) : (
                    <Typography variant="caption" sx={{ visibility: "hidden" }}>
                      placeholder
                    </Typography>
                  )}
                  <FormControl
                    fullWidth
                    error={"role" in touched && Boolean(touched.role && fieldError("role"))}
                    size="medium"
                  >
                    <InputLabel>Role</InputLabel>
                    <Select
                      name="role"
                      label="Role"
                      value={form.role}
                      onChange={handleChange}
                      onBlur={() => markTouched("role")}
                      MenuProps={{
                        PaperProps: { style: { maxHeight: 240 } },
                      }}
                    >
                      {roles.map((r:RolesType) => (
                        <MenuItem key={r.id } value={r.id }>
                          {r.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                {/* Status toggle */}
                <FormControlLabel
                  control={
                    <Switch
                      checked={!!form.status}
                      onChange={handleToggle}
                      size="medium"
                      sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": {
                          color: "grey.800",
                        },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                          {
                            backgroundColor: "grey.800",
                          },
                      }}
                    />
                  }
                  label={form.status ? "Active" : "Inactive"}
                />
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box
          sx={{
            width: "90%",
            mx: "auto",
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            mt: 5,
          }}
        >
          <Button variant="outlined" onClick={() => router.push("/users")}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!isValid || submitting}
            onClick={handleSubmit}
            sx={{
              width: "90px",
              bgcolor: !submitting ? "grey.800" : "grey.400",
              color: "common.white",
              "&:hover": { bgcolor: !submitting ? "grey.900" : "grey.400" },
            }}
          >
            {submitting ? "Adding..." : "Add"}
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          py: 1,
          fontSize: "0.7rem",
          color: "text.secondary",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        © {new Date().getFullYear()} ecom
      </Box>

      
    </Box>
  );
};

export default AddUser;

"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  Divider,
  FormControlLabel,
  Switch,
} from "@mui/material";

import { useParams, useRouter } from "next/navigation";
import PageHeader from "../../../_components/PageHeader";
import axiosapi from "@/app/_lib/AxiosInstance";
import { RolesType } from "@/app/_types/RolesType";
import { showToast as toast, SUCCESS, ERROR } from "@/app/_lib/customToasts";
import { isAxiosError } from "axios";
import { SelectChangeEvent } from "@mui/material";

const EditUser = () => {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    email: "",
    mobile: "",
    status: true,
  });

  const [roles, setRoles] = useState<Array<RolesType>>([]);
  const [selectedRoleId, setSelectedRoleId] = useState("");

  const [bootLoading, setBootLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setBootLoading(true);
      try {
        const userRes = await axiosapi.get(`/users/${id}`, {
          withCredentials: true,
        });
        const user =
          userRes?.data?.user ||
          userRes?.data?.data?.user ||
          userRes?.data?.data ||
          userRes?.data ||
          {};

        if (!mounted) return;

        setForm({
          username: user?.username || "",
          email: user?.email || "",
          mobile: user?.mobile || "",
          status: typeof user?.status === "boolean" ? user.status : true,
        });

        const rolesRes = await axiosapi.get(`/roles`, {
          withCredentials: true,
        });
        const roleList = (
          rolesRes?.data?.data?.roles ||
          rolesRes?.data?.data ||
          rolesRes?.data ||
          []
        )
          .map((r: RolesType) => ({ id: r?.id, name: r?.name }))
          .filter((r: RolesType) => r.id && r.name);

        setRoles(roleList);

        const roleNameFromUser = user?.role || "";
        const match =
          roleList.find(
            (r: RolesType) =>
              r.name?.toLowerCase() === String(roleNameFromUser).toLowerCase()
          ) || null;
        setSelectedRoleId(match?.id || "");

        toast(SUCCESS, "User loaded");
      } catch (err) {
        if (isAxiosError(err)) {
          toast(
            ERROR,

            err?.response?.data?.error || "Failed to load user"
          );
        }
      } finally {
        if (mounted) setBootLoading(false);
      }
    };

    if (id) load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleRoleChange = (e: SelectChangeEvent) =>
    setSelectedRoleId(e.target.value);
  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, status: e.target.checked }));

  const invalid = useMemo(() => {
    const uOK = form.username.trim().length >= 3;
    const eOK = /.+@.+\..+/.test(form.email.trim());
    const mOK = /^[0-9]{10}$/.test(String(form.mobile).trim());
    const rOK = !!selectedRoleId;
    return !(uOK && eOK && mOK && rOK);
  }, [form, selectedRoleId]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...form, role: selectedRoleId, status: !!form.status };
      await axiosapi.put(`/users/${id}`, payload, {
        withCredentials: true,
      });
      toast(SUCCESS, "User updated successfully!");

      setTimeout(() => router.push("/users"), 600);
    } catch (err) {
      if (isAxiosError(err)) {
        toast(ERROR, err?.response?.data?.error || "Update failed");
      }
    } finally {
      setSaving(false);
    }
  };

  const crumbs = [{ label: "Users", to: "/users" }, { label: "Edit User" }];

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

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2, mt: 9 }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Card sx={{ width: "60%", p: 2 }}>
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
                  gap: 5,
                  opacity: bootLoading ? 0.6 : 1,
                  pointerEvents: bootLoading ? "none" : "auto",
                }}
              >
                <TextField
                  label="Username"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  size="medium"
                  fullWidth
                />
                <TextField
                  label="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  size="medium"
                  fullWidth
                />
                <TextField
                  label="Mobile (10 digits)"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  size="medium"
                  fullWidth
                />
                <FormControl fullWidth size="medium">
                  <InputLabel id="role-label">Role</InputLabel>
                  <Select
                    labelId="role-label"
                    label="Role"
                    value={selectedRoleId}
                    onChange={handleRoleChange}
                    MenuProps={{ PaperProps: { style: { maxHeight: 240 } } }}
                  >
                    {roles.map((r) => (
                      <MenuItem key={r.id} value={r.id}>
                        {r.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Status toggle (matches grey styling like Category) */}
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
            width: "60%",
            mx: "auto",
            display: "flex",
            justifyContent: "flex-end",
            gap: 1.5,
            mt: 6,
          }}
        >
          <Button
            variant="outlined"
            size="large"
            onClick={() => router.push("/users")}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            size="large"
            onClick={handleSave}
            disabled={saving || bootLoading || invalid}
            sx={{
              bgcolor: !saving ? "grey.800" : "grey.400",
              color: "common.white",
              "&:hover": { bgcolor: !saving ? "grey.900" : "grey.400" },
            }}
          >
            {saving ? "Saving..." : "Save User"}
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

export default EditUser;

"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";

import { useRouter } from "next/navigation";
import axios, { isAxiosError } from "axios";
import PageHeader from "../../_components/PageHeader";
import { showToast as toast, SUCCESS, ERROR } from "@/app/_lib/customToasts";
import axiosapi from "@/app/_lib/AxiosInstance";

export default function AddCategory() {
  const router = useRouter();

  const [cat, setCat] = useState({
    name: "",
    description: "",
    status: true,
  });
  const [loading, setLoading] = useState(false);

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCat((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const toggleStatus = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCat((s) => ({ ...s, status: e.target.checked }));
  };

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cat.name.trim()) {
      toast("Category name is required", "warning");
      return;
    }
    setLoading(true);
    try {
      const res = await axiosapi.post("/category/create-category", cat);

      toast(SUCCESS, res?.data?.message || "Category added successfully!");

      setTimeout(() => router.push("/categories"), 600);
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,

          err?.response?.data?.error || "Failed to add category"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const crumbs = [
    { label: "Categories", to: "/categories" },
    { label: "Add Category" },
  ];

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

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2, mt: 10 }}>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <Card sx={{ width: "90%", p: 2 }}>
            <CardContent
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Category Details
              </Typography>

              <Box
                component="form"
                id="category-form"
                onSubmit={submitHandler}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                }}
              >
                <TextField
                  name="name"
                  label="Category Name"
                  required
                  value={cat.name}
                  onChange={changeHandler}
                  fullWidth
                  size="medium"
                />

                <TextField
                  name="description"
                  label="Description"
                  value={cat.description}
                  onChange={changeHandler}
                  fullWidth
                  size="medium"
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={!!cat.status}
                      onChange={toggleStatus}
                      size="medium"
                    />
                  }
                  label={cat.status ? "Active" : "Inactive"}
                  sx={{ gridColumn: "1 / span 1" }}
                />

                <Box />

                <button type="submit" style={{ display: "none" }} />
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
            mt: 4,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => router.push("/categories")}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            form="category-form"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Category"}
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
}

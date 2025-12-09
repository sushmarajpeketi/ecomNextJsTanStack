"use client"

import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,

} from "@mui/material";

import { useRouter,useParams } from "next/navigation";
import PageHeader from "../../../_components/PageHeader";
import { showToast as toast,SUCCESS,ERROR } from './../../../_lib/customToasts';
import axiosapi from "@/app/_lib/AxiosInstance";

const EditCategory = () => {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState({
    name: "",
    description: "",
    status: true,
  });

  

  const loadCategory = async () => {

    setLoading(true);
    try {
      const res = await axiosapi(`/category/${id}`);
      const data = res?.data?.data || res?.data;
      setCategory({
        name: data?.name || "",
        description: data?.description || "",
        status: typeof data?.status === "boolean" ? data.status : true,
      });
      toast(SUCCESS,"Category loaded", );
    } catch {
      toast(ERROR,"Failed to load category");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadCategory();
  }, []);

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    setCategory((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCategory((s) => ({ ...s, status: e.target.checked }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axiosapi.put(`/category/${id}`, category);
      toast("Category updated successfully", "success");
      setTimeout(() => router.push("/categories"), 600);
    } catch {
      toast(ERROR,"Update failed");
    } finally {
      setLoading(false);
    }
  };

  const crumbs = [{ label: "Categories", to: "/categories" }, { label: "Edit Category" }];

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
        <PageHeader  crumbs={crumbs}  />
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2 ,mt:8}}>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <Card sx={{ width: "90%", p: 2 }}>
            <CardContent sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Category Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                  opacity: loading ? 0.6 : 1,
                  pointerEvents: loading ? "none" : "auto",
                }}
              >
                <TextField
                  label="Category Name"
                  name="name"
                  value={category.name}
                  onChange={handleChange}
                  fullWidth
                  size="medium"
                />
                <TextField
                  label="Description"
                  name="description"
                  value={category.description}
                  onChange={handleChange}
                  fullWidth
                  size="medium"
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={!!category.status}
                      onChange={handleToggle}
                      size="medium"
                      sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": { color: "grey.800" },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                          backgroundColor: "grey.800",
                        },
                      }}
                    />
                  }
                  label={category.status ? "Active" : "Inactive"}
                />
                <Box />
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
            mt: 7,
          }}
        >
          <Button variant="outlined" onClick={() => router.push("/categories")} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={loading}
            onClick={handleSave}
            sx={{
              bgcolor: !loading ? "grey.800" : "grey.400",
              color: "common.white",
              "&:hover": { bgcolor: !loading ? "grey.900" : "grey.400" },
            }}
          >
            {loading ? "Saving..." : "Save"}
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

export default EditCategory;

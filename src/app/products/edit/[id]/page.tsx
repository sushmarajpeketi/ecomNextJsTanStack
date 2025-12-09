"use client"

import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";


import { SelectChangeEvent } from "@mui/material";
import axios, { isAxiosError } from "axios";
import { useRouter, useParams } from "next/navigation";
import PageHeader from "../../../_components/PageHeader";
import { CategoryType } from "@/app/_types/categoryType";
import { showToast as toast, SUCCESS, ERROR } from "@/app/_lib/customToasts";
import axiosapi from "@/app/_lib/AxiosInstance";

const EditProduct = () => {
  const { id } = useParams();
  const router = useRouter()
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [catsLoading, setCatsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setCatsLoading(true);
      try {
        const res = await axiosapi.get(`/category?rows=100`);
        const list = res?.data?.data ?? [];
        setCategories(Array.isArray(list) ? list : []);
      } catch (err) {
        if (isAxiosError(err)) {
          toast(
            ERROR,

            err?.response?.data?.error || "Failed to load user"
          );
        }
      } finally {
        setCatsLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!id) return;
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const res = await axiosapi.get(`/products/${id}`);
      const product = res.data?.data || res.data;
      const categoryValue =
        typeof product?.category === "object"
          ? product?.category?.name || ""
          : product?.category || "";
      setForm({
        name: product?.name || "",
        description: product?.description || "",
        price: product?.price ?? "",
        category: categoryValue,
        image: product?.image || null,
      });
      setPreview(product?.image || null);
      toast(SUCCESS, "Product loaded");
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,

          err?.response?.data?.error || "Failed to load the product."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>  | SelectChangeEvent) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleImageUpload = async (e:React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await axios.post(`/products/upload-image`, fd, {
        withCredentials: true,
      });
      const imageUrl = res.data?.url;
      setForm((s) => ({ ...s, image: imageUrl }));
      setPreview(URL.createObjectURL(file));
      toast(SUCCESS, "Image uploaded");
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,

          err?.response?.data?.error || "Image upload failed"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) {
      toast(ERROR, "Please fill name, price and category");
      return;
    }
    setLoading(true);
    try {
      await axiosapi.put(`/products/${id}`, form);
      toast(SUCCESS,"Product updated successfully!");
      setTimeout(() => router.push("/products"), 600);
    } catch (err) {
      if (isAxiosError(err)) {
          toast(
            ERROR,

            err?.response?.data?.error || "Failed to update product"
          );
        }
      
    } finally {
      setLoading(false);
    }
  };

  const saveEnabled =
    !loading && !!form.name && !!form.price && !!form.category;

  const crumbs = [
    { label: "Products", to: "/products" },
    { label: "Edit Product" },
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
        <PageHeader crumbs={crumbs}  />
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2, mt: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <Card sx={{ width: "90%", p: 2 }}>
            <CardContent
              sx={{ display: "flex", flexDirection: "column", gap: 5 }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Product Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 3,
                }}
              >
                <TextField
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  size="medium"
                />
                <TextField
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  fullWidth
                  size="medium"
                />
                <TextField
                  label="Price"
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  fullWidth
                  size="medium"
                />
                <FormControl fullWidth size="medium">
                  <InputLabel>Category</InputLabel>
                  <Select
                    label="Category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    disabled={catsLoading}
                    MenuProps={{
                      PaperProps: { style: { maxHeight: 240 } },
                    }}
                  >
                    {categories.map((c) => (
                      <MenuItem key={c.id} value={c.name}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    border: "1px solid lightgray",
                    borderRadius: "10px",
                    p: 2,
                  }}
                >
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    disabled={loading}
                    size="large"
                    sx={{ width: "40%" }}
                  >
                    Upload Image
                    <input
                      hidden
                      accept="image/*"
                      type="file"
                      onChange={handleImageUpload}
                    />
                  </Button>
                  {preview && (
                    <img
                      src={preview}
                      alt="preview"
                      style={{
                        width: 90,
                        height: 90,
                        borderRadius: 8,
                        objectFit: "cover",
                        border: "1px solid #ddd",
                      }}
                    />
                  )}
                </Box>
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
          <Button variant="outlined" onClick={() => router.push("/products")}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!saveEnabled}
            onClick={handleSave}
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

export default EditProduct;

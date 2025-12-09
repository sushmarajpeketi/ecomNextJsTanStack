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
} from "@mui/material";
import axios, { isAxiosError } from "axios";
import { showToast as toast, SUCCESS, ERROR } from "@/app/_lib/customToasts";
import { useRouter } from "next/navigation";
import PageHeader from "../../_components/PageHeader";
import { CategoryType } from "@/app/_types/categoryType";
import { SelectChangeEvent } from "@mui/material";
import axiosapi from "@/app/_lib/AxiosInstance";


type ProductForm = {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string | null;
};

const AddProductPage = () => {
  const router = useRouter();
  const [form, setForm] = useState<ProductForm>({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [catsLoading, setCatsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setCatsLoading(true);
      try {
        const res = await axiosapi(`/category?rows=100&status=true`);
        const raw = Array.isArray(res?.data?.data) ? res.data.data : [];

        const list = raw.map((c: CategoryType) => ({
          id: c.id,
          name: c.name,
        }));
        setCategories(list);
      } catch (err) {
        if (isAxiosError(err)) {
          toast(
            ERROR,

            err?.response?.data?.error || "Failed to load categories"
          );
        }
      } finally {
        setCatsLoading(false);
      }
    })();
  }, []);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | SelectChangeEvent
  ) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await axiosapi.post(`/products/upload-image`, fd);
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

  const handleAdd = async () => {
    if (!form.name || !form.price || !form.category) {
      toast(ERROR, "Please fill name, price and category");
      return;
    }
    setLoading(true);
    const payload = { ...form, price: Number(form.price) };
    try {
      await axiosapi.post(`/products/create-product`, payload);
      toast(SUCCESS, "Product added successfully!");
      setTimeout(() => router.push("/products"), 600);
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,

          err?.response?.data?.error || "Failed to add product"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const addEnabled = !loading && !!form.name && !!form.price && !!form.category;

  const crumbs = [
    { label: "Products", to: "/products" },
    { label: "Add Product" },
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

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2, mt: 7 }}>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <Card sx={{ width: "90%", p: 2 }}>
            <CardContent
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Product Details
              </Typography>

              <Box
                sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}
              >
                <TextField
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                />
                <TextField
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                />
                <TextField
                  label="Price"
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                />

                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    label="Category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    disabled={catsLoading}
                    MenuProps={{ PaperProps: { style: { maxHeight: 240 } } }}
                  >
                    {categories.length === 0 ? (
                      <MenuItem disabled value="">
                        {catsLoading ? "Loading..." : "No categories"}
                      </MenuItem>
                    ) : (
                      categories.map((c: CategoryType) => (
                        <MenuItem key={c.id} value={c.id}>
                          {c.name}
                        </MenuItem>
                      ))
                    )}
                  </Select>
                </FormControl>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    border: "1px solid lightgray",
                    borderRadius: "9px",
                    p: 1.25,
                  }}
                >
                  <Button
                    variant="outlined"
                    component="label"
                    sx={{ width: "30%" }}
                    disabled={loading}
                  >
                    Upload Image
                    <input
                      hidden
                      accept="image/*"
                      type="file"
                      onChange={handleImageUpload}
                    />
                  </Button>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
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
          <Button
            variant="outlined"
            sx={{ width: 90 }}
            onClick={() => router.push("/products")}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!addEnabled}
            onClick={handleAdd}
            sx={{ width: 90 }}
          >
            {loading ? "Adding..." : "Add"}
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

export default AddProductPage;

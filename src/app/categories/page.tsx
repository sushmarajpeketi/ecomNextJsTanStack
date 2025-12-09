"use client";
import React, { useEffect, useState, useContext } from "react";
import axios, { isAxiosError } from "axios";
import {
  Box,
  Stack,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs,{Dayjs} from "dayjs";
import PageHeader from "../_components/PageHeader";
import CategoryTable from "../_components/CategoriesTable";
import { showToast as toast, SUCCESS, ERROR } from "../_lib/customToasts";
import { useRouter } from "next/navigation";
import { userContext } from "../_context/UserProvider";
import { CategoryType } from "../_types/categoryType";
import axiosapi from "../_lib/AxiosInstance";


const Category = () => {
  const cntxt = useContext(userContext);
 const user = cntxt ? cntxt.user : null;
  const router = useRouter()

  
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

 type filterType = {
  searchWord: string,
  status: boolean | string ,
  from: Dayjs | null,
  to: Dayjs | null
 }

 type overridesType = {
  fetchTotal? : boolean 
 }
  const [filters, setFilters] = useState<filterType>({
    searchWord: "",
    status: "all", 
    from:  null, 
    to:  null, 
  });

  const [fetchTotal, setFetchTotal] = useState(true);
  const [sort, setSort] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [toggleOpen, setToggleOpen] = useState(false);
  const [toggleId, setToggleId] = useState<string | null>(null);
  const [toggleNextVal, setToggleNextVal] = useState<boolean | null>(null);

  useEffect(() => {
    fetchCategories(fetchTotal);
  }, [page, rowsPerPage, sort, order]);

  const buildQuery = (overrides:overridesType = {}) => {
    const current = {
      page,
      rows: rowsPerPage,
      sort,
      order,
      ...filters,
      ...overrides,
    };

    const params = new URLSearchParams();
    params.set("page", String(current.page));
    params.set("rows", String(current.rows));
    params.set("sort", current.sort);
    params.set("order", current.order);

    if (current.searchWord?.trim())
      params.set("searchWord", current.searchWord.trim());
    if (typeof current.status === "boolean" )
      params.set("status", current.status.toString());

    if (current.from)
      params.set("from", dayjs(current.from).format("YYYY-MM-DD"));
    if (current.to) params.set("to", dayjs(current.to).format("YYYY-MM-DD"));

    if (fetchTotal ||  overrides.hasOwnProperty("fetchTotal") && overrides?.fetchTotal === true)
      params.set("fetchTotal", "true");
    return `?${params.toString()}`;
  };

  const fetchCategories = async (forceTotal = false, overrides = {}) => {
    try {
      setLoading(true);
      const qs = buildQuery({ ...overrides, fetchTotal: forceTotal });
      const res = await axiosapi.get(`/category${qs}`, {
        withCredentials: true,
      });

      const list = res?.data?.data || [];
      setCategories(list);

      if (forceTotal && typeof res.data.total === "number") {
        setTotal(res.data.total);
        setFetchTotal(false);

        const params = new URLSearchParams(qs.slice(1));
        const currentRows = Number(params.get("rows")) || rowsPerPage;
        const currentPage = Number(params.get("page")) || 0;
        const lastPage = Math.max(
          0,
          Math.ceil(res.data.total / currentRows) - 1
        );

        if (currentPage > lastPage) {
          setPage(lastPage);
          return;
        }
      }
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,
          err?.response?.data?.error ||
            err?.message ||
            "Failed to load categories"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    setPage(0);
    setFetchTotal(true);
    fetchCategories(true, { page: 0 });
  };

  const clearFilters = () => {
    setFilters({ searchWord: "", status: "all", from:  null, to: null });
    setPage(0);
    setFetchTotal(true);
    fetchCategories(true, {
      page: 0,
      searchWord: "",
      status: "all",
      from: undefined,
      to: undefined,
    });
  };

  const openDeleteConfirm = (id: string) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };
  const handleDeleteConfirm = async () => {
    try {
      await axiosapi.delete(`/category/${deleteId}`, {
        withCredentials: true,
      });
      toast(SUCCESS, "Category deleted!");

      const nextPage = categories.length === 1 && page > 0 ? page - 1 : page;
      setPage(nextPage);
      setFetchTotal(true);
      await fetchCategories(true, { page: nextPage });
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,
          err?.response?.data?.error || err.message || "Delete failed"
        );
      }
    } finally {
      setDeleteOpen(false);
      setDeleteId(null);
    }
  };
  const handleDeleteCancel = () => {
    setDeleteOpen(false);
    setDeleteId(null);
  };

  const openToggleConfirm = (id: string, nextVal: boolean) => {
    setToggleId(id);
    setToggleNextVal(nextVal);
    setToggleOpen(true);
  };

  const handleToggleConfirm = async () => {
    try {
      await axiosapi.put(
        `/category/${toggleId}`,
        { status: toggleNextVal }
      );
      toast(SUCCESS, `Category ${toggleNextVal ? "activated" : "deactivated"}`);
      await fetchCategories(false);
    } catch (err) {
      if (isAxiosError(err)) {
        toast(
          ERROR,

          err?.response?.data?.error ||
            err?.message ||
            "Failed to update status"
        );
      }
    } finally {
      setToggleOpen(false);
      setToggleId(null);
      setToggleNextVal(null);
    }
  };
  const handleToggleCancel = () => {
    setToggleOpen(false);
    setToggleId(null);
    setToggleNextVal(null);
  };

  const handleChangeRowsPerPage = (newRows: number) => {
    const r = Number(newRows) || 10;
    setRowsPerPage(r);
    setPage(0);
    setFetchTotal(true);
    fetchCategories(true, { rows: r, page: 0 });
  };
  const handleSort = (field: string) => {
    const nextOrder =
      sort === field ? (order === "asc" ? "desc" : "asc") : "asc";
    setSort(field);
    setOrder(nextOrder);
    setPage(0);
    setFetchTotal(true);
    fetchCategories(true, { sort: field, order: nextOrder, page: 0 });
  };

  const handleEdit = (id: string) => router.push(`/categories/edit/${id}`);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontSize: "0.85rem",
        // mt: 1,
        // pt: 1,
        gap: 0,
      }}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: (t) => t.zIndex.appBar + 1,
          bgcolor: "background.paper",

          px: 2,
          pt:1,
          pb: 1,
        }}
      >
        <PageHeader crumbs={[{ label: "Categories" }]}  />
        <Divider sx={{ my: 1 }} />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
              mt: 2.1,
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="center"
            >
              <Tooltip title="Search by name or description" arrow>
                <TextField
                  label="Search"
                  variant="outlined"
                  size="small"
                  value={filters.searchWord}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, searchWord: e.target.value }))
                  }
                  sx={{ minWidth: 240,color:"text.main" }}
                />
              </Tooltip>

              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  label="Status"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, status: e.target.value }))
                  }
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
                </Select>
              </FormControl>

              <DatePicker
                label="Created From"
                value={filters.from}
                onChange={(val) => setFilters((f) => ({ ...f, from: val }))}
                slotProps={{ textField: { size: "small" } }}
                format="DD/MM/YYYY"
              />

              <DatePicker
                label="Created To"
                value={filters.to}
                onChange={(val) => setFilters((f) => ({ ...f, to: val }))}
                slotProps={{ textField: { size: "small" } }}
                format="DD/MM/YYYY"
              />
            </Stack>

            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              justifyContent="flex-end"
            >
              <Button
                type="submit"
                variant="contained"
                endIcon={<SearchIcon />}
                sx={{
                  borderColor: "grey.800",
                  color: "grey.800",
                  "&:hover": { borderColor: "grey.900", color: "grey.900" },
                }}
              >
                Search
              </Button>

              <Button type="button" variant="outlined" onClick={clearFilters}>
                Clear
              </Button>

              {user?.permissions["categories"].includes("write") ? (
                <Button
                  variant="contained"
                  endIcon={<AddIcon />}
                  onClick={() =>router.push("/categories/add")}
                  sx={{
                    bgcolor: "primary.main",
                    color: "text.primary",
                    "&:hover": { bgcolor: "grey.900" },
                  }}
                >
                  Add
                </Button>
              ) : null}
            </Stack>
          </Box>
        </LocalizationProvider>
      </Box>

      <Box sx={{ flex: 1, px: 2, pb: 2 }}>
        <CategoryTable
          categories={categories}
          page={page}
          rowsPerPage={rowsPerPage}
          pageSetter={setPage}
          rowsPerPageSetter={handleChangeRowsPerPage}
          length={total}
          onEdit={handleEdit}
          onDelete={openDeleteConfirm}
          onToggle={openToggleConfirm}
          sort={sort}
          order={order}
          onSort={handleSort}
          loading={loading}
        />
      </Box>

      <Box
        component="footer"
        sx={{
          mt: "auto",
          width: "100%",
          bgcolor: "grey.300",
          color: "text.secondary",
          textAlign: "center",
          lineHeight: "40px",
          height: 40,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        © {new Date().getFullYear()} ecom
      </Box>

      <Dialog
        open={deleteOpen}
        onClose={handleDeleteCancel}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete Category?</DialogTitle>
        <DialogContent>This will mark the category as deleted.</DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleDeleteConfirm}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={toggleOpen}
        onClose={handleToggleCancel}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          {toggleNextVal ? "Activate Category?" : "Deactivate Category?"}
        </DialogTitle>
        <DialogContent>
          {toggleNextVal
            ? "You’re activating this category. Continue?"
            : "You’re deactivating this category. Are you sure?"}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleToggleCancel}>Cancel</Button>
          <Button
            color={toggleNextVal ? "primary" : "error"}
            variant="contained"
            onClick={handleToggleConfirm}
          >
            {toggleNextVal ? "Activate" : "Deactivate"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Category;

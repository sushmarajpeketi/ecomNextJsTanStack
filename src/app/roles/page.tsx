"use client"

import React, { useEffect, useMemo, useState, useContext } from "react";
import axios, { isAxiosError } from "axios";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Divider,
} from "@mui/material";
import { userContext } from "../_context/UserProvider";
import SearchIcon from "@mui/icons-material/Search";
import dayjs, { Dayjs } from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import RolesTable from "../_components/RolesTable";
import PageHeader from "../_components/PageHeader";
import { useRouter } from "next/navigation";
import axiosapi from "../_lib/AxiosInstance";
import { showToast as toast, SUCCESS, ERROR } from "../_lib/customToasts";
import { RolesType } from "../_types/RolesType";

const OPERATIONS = ["read", "write", "delete"];

const Roles = () => {
  const cntxt = useContext(userContext);
  const user = cntxt ? cntxt.user : null;
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [count, setCount] = useState(0);

  const [roles, setRoles] = useState<RolesType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [sort, setSort] = useState<string>("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  type searchObjType = {
    searchWord: string;
    from: Dayjs | null;
    to: Dayjs | null;
    isActive: boolean | string;
  };

  type OverridesType =
    | {
        searchObj?: searchObjType;
        fetchTotalParams?: boolean;
      }
    | {};

  const [searchObj, setSearchObj] = useState<searchObjType>({
    searchWord: "",
    from: null,
    to: null,
    isActive: "",
  });

  // status toggle confirm
  const [toggleOpen, setToggleOpen] = useState(false);
  const [toggleId, setToggleId] = useState<string | null>(null);
  const [toggleNextVal, setToggleNextVal] = useState<boolean | null>(null);

  const buildQuery = (
    fetchTotalParam = true,
    overrides: OverridesType = {}
  ) => {
    const current = { page, rows: rowsPerPage, sort, order, ...overrides };
    const p = new URLSearchParams();
    p.set("page", current.page.toString());
    p.set("rows", current.rows.toString());
    p.set("sort", current.sort);
    p.set("order", current.order);

    let so = searchObj;
    if ("searchObj" in overrides) {
      so = overrides.searchObj ?? searchObj;
    }

    if (so.searchWord?.trim()) p.set("searchWord", so.searchWord.trim());
    if (so.from) p.set("from", dayjs(so.from).format("YYYY-MM-DD"));
    if (so.to) p.set("to", dayjs(so.to).format("YYYY-MM-DD"));
    if (so.isActive !== "") p.set("isActive", so.isActive.toString());

    if (fetchTotalParam) p.set("fetchTotal", "true");
    return `?${p.toString()}`;
  };

  const fetchRoles = async (fetchTotalParam = true, overrides = {}) => {
    setLoading(true);
    try {
      const url = `/roles${buildQuery(fetchTotalParam, overrides)}`;
      const res = await axiosapi.get(url);
      const data = res?.data?.data || [];
      setRoles(data);
      if (res?.data?.total !== undefined) setCount(res.data.total);
      else if (fetchTotalParam) setCount(data.length);
    } catch (e) {
      if (isAxiosError(e)) {
        toast(
          ERROR,
          e?.response?.data?.error || e.message || "Failed to load roles"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles(true);
  }, []);

  const handleClearAll = () => {
    const initial = {
      page: 0 as number,
      rows: 10 as number,
      sort: "createdAt" as string,
      order: "desc" as "asc" | "desc",
      searchObj: {
        searchWord: "",
        from: null,
        to: null,
        isActive: "",
      } as searchObjType,
    };
    setSearchObj(initial.searchObj);
    setSort(initial.sort);
    setOrder(initial.order);
    setRowsPerPage(initial.rows);
    setPage(initial.page);
    fetchRoles(true, initial);
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
    fetchRoles(true, { page: newPage });
  };

  const handleChangeRowsPerPage = (newRows: number) => {
    const rows = Number(newRows) || 10;
    setRowsPerPage(rows);
    setPage(0);
    fetchRoles(true, { rows, page: 0 });
  };

  const handleSort = (field: string) => {
    let nextOrder = "asc" as "asc" | "desc";
    if (sort === field) nextOrder = order === "asc" ? "desc" : "asc";
    else nextOrder = field === "createdAt" ? "desc" : "asc";
    setSort(field);
    setOrder(nextOrder);
    setPage(0);
    fetchRoles(true, { sort: field, order: nextOrder, page: 0 });
  };

  // status toggle
  const openToggleConfirm = (id: string, nextVal: boolean) => {
    setToggleId(id);
    setToggleNextVal(nextVal);
    setToggleOpen(true);
  };
  const handleToggleConfirm = async () => {
    try {
      await axiosapi.put(
        `/roles/edit/${toggleId}`,
        { isActive: toggleNextVal },
        { withCredentials: true }
      );
      toast(SUCCESS, `Role ${toggleNextVal ? "activated" : "deactivated"}`);
      await fetchRoles(false);
    } catch (e) {
      if (isAxiosError(e)) {
        toast(
          ERROR,
          e?.response?.data?.error || e.message || "Failed to update status"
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

  const handleView = (id: string) => router.push(`/roles/view/${id}`);
  const handleEdit = (id: string) => router.push(`/roles/edit/${id}`);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        p: 0,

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
          pt: 1,

          pb: 1,
        }}
      >
        <PageHeader crumbs={[{ label: "Roles" }]} />
        <Divider sx={{ my: 1 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            width: "100%",
            mt: 2.1,
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
            width="100%"
            sx={{
              rowGap: 1.5,
              "& .MuiFormControl-root, & .MuiTextField-root": {
                minWidth: { xs: 200, sm: 220 },
              },
            }}
          >
            <Tooltip title="Search by name and description" arrow>
              <TextField
                name="searchWord"
                label="Search"
                value={searchObj.searchWord}
                onChange={(e) =>
                  setSearchObj((s) => ({ ...s, searchWord: e.target.value }))
                }
                size="small"
              />
            </Tooltip>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DesktopDatePicker
                label="Created from"
                value={searchObj.from || null}
                onChange={(v) => setSearchObj((s) => ({ ...s, from: v }))}
                slotProps={{ textField: { size: "small" } }}
              />
              <DesktopDatePicker
                label="Created to"
                value={searchObj.to || null}
                onChange={(v) => setSearchObj((s) => ({ ...s, to: v }))}
                slotProps={{ textField: { size: "small" } }}
              />
            </LocalizationProvider>

            <FormControl size="small">
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={searchObj.isActive}
                onChange={(e) =>
                  setSearchObj((s) => ({ ...s, isActive: e.target.value }))
                }
              >
                <MenuItem value="">Any</MenuItem>
                <MenuItem value="true">Active</MenuItem>
                <MenuItem value="false">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" spacing={1.25} alignItems="center">
            <Button
              variant="contained"
              size="medium"
              onClick={() => {
                setPage(0);
                fetchRoles(true, { page: 0, searchObj });
              }}
              endIcon={<SearchIcon />}
              sx={{ color: "grey.800", px: 2.5 }}
            >
              Search
            </Button>
            <Button
              variant="outlined"
              size="medium"
              onClick={handleClearAll}
              sx={{ px: 2 }}
            >
              Clear
            </Button>
            {user?.permissions["roles"].includes("write") ? (
              <Button
                variant="contained"
                size="medium"
                onClick={() => router.push("/roles/add")}
                sx={{
                  px: 2.5,
                  bgcolor: "primary.main",
                  "&:hover": { bgcolor: "grey.900" },
                }}
              >
                Add
              </Button>
            ) : null}
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, px: 2, pb: 2 }}>
        <RolesTable
          roles={roles}
          page={page}
          rowsPerPage={rowsPerPage}
          pageSetter={handleChangePage}
          rowsPerPageSetter={handleChangeRowsPerPage}
          length={count}
          loading={loading}
          sort={sort}
          order={order}
          onSort={handleSort}
          onToggle={openToggleConfirm}
          onView={handleView}
          onEdit={handleEdit}
        />
      </Box>

      {/* Status confirmation */}
      <Dialog
        open={toggleOpen}
        onClose={handleToggleCancel}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          {toggleNextVal ? "Activate Role?" : "Deactivate Role?"}
        </DialogTitle>
        <DialogContent>
          {toggleNextVal ? (
            <>You’re activating this role. Continue?</>
          ) : (
            <>You’re deactivating this role. Are you sure?</>
          )}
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
    </Box>
  );
};

export default Roles;

"use client";

import { isAxiosError } from "axios";
import { useEffect, useState, useContext } from "react";
import { Box, Stack, TextField, Button, Divider } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { userContext } from "../_context/UserProvider";
import PageHeader from "../_components/PageHeader";
import { useRouter } from "next/navigation";
import UsersTable from "../_components/UsersTable";

import { Dayjs } from "dayjs";
import { showToast as toast, SUCCESS, ERROR } from "../_lib/customToasts";
import axiosapi from "../_lib/AxiosInstance";

type searchObjectType = {
  searchWord: string;
  from: Dayjs | null;
  to: Dayjs | null;
};

const Users = () => {
  const router = useRouter();
  const cntxt = useContext(userContext);
  const globalUser = cntxt ? cntxt.user : null;

  const [length, setLength] = useState(0);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchObj, setSearchObj] = useState<searchObjectType>({
    searchWord: "",
    from: null,
    to: null,
  });

  const buildQueryString = (wantCount: boolean) => {
    const p = new URLSearchParams();
    p.set("page", String(page));
    p.set("rows", String(rowsPerPage));
    if (searchObj.searchWord?.trim())
      p.set("searchWord", searchObj.searchWord.trim());
    if (searchObj.from)
      p.set("from", searchObj.from.startOf("day").toISOString());
    if (searchObj.to) p.set("to", searchObj.to.endOf("day").toISOString());
    if (wantCount) p.set("length", "true");
    return `?${p.toString()}`;
  };

  const fetchUsers = async (wantCount = false) => {
    try {
      const qs = buildQueryString(wantCount);
      const res = await axiosapi.get(`users${qs}`, {
        withCredentials: true,
      });
      setUsers(res?.data?.data?.users || []);
      if (res?.data?.data?.count !== undefined) setLength(res.data.data.count);
    } catch (e) {
      if (isAxiosError(e))
        toast(
          ERROR,
          e?.response?.data?.message || e.message || "Failed to fetch users"
        );
    }
  };

  const deleteHandler = async (id: string) => {
    try {
      await axiosapi.delete(`/users/${id}`, {
        withCredentials: true,
      });
      toast(SUCCESS, "user is deleted successfully!.");
      await fetchUsers(true);
      return;
    } catch (e) {
      if (isAxiosError(e)) {
        return toast(ERROR, e?.response?.data?.error);
      }
      toast(ERROR, "user is not deleted, something went wrong!");
    }
  };

  useEffect(() => {
    if (page === 0) fetchUsers(true);
    else fetchUsers(false);
  }, [page, rowsPerPage]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(0);
      fetchUsers(true);
    }, 250);
    return () => clearTimeout(t);
  }, [searchObj.from, searchObj.to]);

  const triggerSearch = () => {
    setPage(0);
    fetchUsers(true);
  };

  const clearFilters = () => {
    setSearchObj({ searchWord: "", from: null, to: null });
    setPage(0);
    fetchUsers(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          position: "sticky",
          overflowY: "hidden",
          top: 0,
          zIndex: (t) => t.zIndex.appBar + 1,
          px: 2,
          pt: 1,
          pb: 1,
          bgcolor: "background.paper",
        }}
      >
        <PageHeader crumbs={[{ label: "Users" }]} />
        <Divider sx={{ my: 2 }} />

        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            triggerSearch();
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            spacing={2}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              flexWrap="wrap"
            >
              <Tooltip title="Search by username, email, mobile, or role" arrow>
                <TextField
                  size="small"
                  name="searchWord"
                  label="Search"
                  value={searchObj.searchWord}
                  onChange={(e) =>
                    setSearchObj((s) => ({
                      ...s,
                      [e.target.name]: e.target.value,
                    }))
                  }
                  sx={{ minWidth: 220 }}
                />
              </Tooltip>

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="From"
                  value={searchObj.from}
                  onChange={(v) => setSearchObj((s) => ({ ...s, from: v }))}
                  maxDate={searchObj.to || undefined}
                  format="DD MMM YYYY"
                  slotProps={{ textField: { size: "small" } }}
                  sx={{ border: "1px solid black" }}
                />

                <DatePicker
                  label="To"
                  value={searchObj.to}
                  onChange={(v) => setSearchObj((s) => ({ ...s, to: v }))}
                  minDate={searchObj.from || undefined}
                  format="DD MMM YYYY"
                  slotProps={{ textField: { size: "small" } }}
                />
              </LocalizationProvider>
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
                size="large"
                endIcon={<SearchIcon />}
                sx={{
                  borderColor: "grey.800",
                  color: "grey.800",
                  "&:hover": { borderColor: "grey.900", color: "grey.900" },
                }}
              >
                Search
              </Button>

              <Button
                type="button"
                variant="outlined"
                size="small"
                onClick={clearFilters}
                sx={{ height: 40 }}
              >
                Clear
              </Button>

              {globalUser?.permissions["users"].includes("write") ? (
                <Button
                  variant="contained"
                  size="small"
                  endIcon={<AddIcon />}
                  onClick={() => router.push("/users/add")}
                  sx={{
                    px: 2.5,
                    height: 40,
                    bgcolor: "primary.main",
                    color: "text.primary",
                    "&:hover": { bgcolor: "grey.900" },
                  }}
                >
                  Add
                </Button>
              ) : null}
            </Stack>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, px: 2, pb: 2, overflowX: "auto" }}>
        <UsersTable
          user={globalUser}
          users={users}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageSetter={setRowsPerPage}
          pageSetter={setPage}
          length={length}
          onDelete={deleteHandler}
        />
      </Box>

      <Box
        component="footer"
        sx={{
          mt: 2,
          position: "static",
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

export default Users;

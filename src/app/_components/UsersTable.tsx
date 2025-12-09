import React, { useEffect, useMemo, useState } from "react";
import axios, { isAxiosError } from "axios";
import {
  Paper,
  Box,
  IconButton,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Switch,
  Tooltip,
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useRouter } from "next/navigation";

import { rowType, UserTableType } from "../_types/userTableType";
import { PartialUserType, UserType } from "../_types/user";
import axiosapi from "../_lib/AxiosInstance";
import { showToast as toast, SUCCESS, ERROR } from "../_lib/customToasts";

const API_BASE = "http://localhost:3000";

type mapStatusType = { [id: string]: boolean };

const UsersTable = ({
  user,
  users = [],
  page,
  rowsPerPage,
  rowsPerPageSetter,
  pageSetter,
  length,
  onDelete,
}: UserTableType) => {
  const router = useRouter();
  const [sort, setSort] = useState<keyof UserType>("username");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  const [confirmDelete, setConfirmDelete] = useState({
    open: false,
    id: "",
    loading: false,
  });

  type confirmToggleType = {
    open: boolean;
    id: string;
    nextVal: boolean | null;
    loading: boolean;
  };

  const [confirmToggle, setConfirmToggle] = useState<confirmToggleType>({
    open: false,
    id: "",
    nextVal: null,
    loading: false,
  });

  const [pending, setPending] = useState<{ [id: string]: boolean }>({});

  const rows = useMemo(
    () =>
      users.map((el) => {
        const roleText = el?.role ? el.role : "-";
        return {
          username: el.username,
          email: el.email,
          mobile: el.mobile,
          role: roleText,
          status: typeof el.status === "boolean" ? el.status : true,
          id: el.id,
          createdAt: el.createdAt,
        };
      }),
    [users]
  );

  const sortedRows = useMemo(() => {
    const arr = [...rows];
    arr?.sort((a: PartialUserType, b: PartialUserType) => {
      const A = (a[sort] ?? "").toString().toLowerCase();
      const B = (b[sort] ?? "").toString().toLowerCase();
      if (A < B) return order === "asc" ? -1 : 1;
      if (A > B) return order === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [rows, sort, order]);

  const handleSort = (field: keyof UserType) => {
    if (sort === field) setOrder((o) => (o === "asc" ? "desc" : "asc"));
    else {
      setSort(field);
      setOrder("asc");
    }
  };

  type columnType = {
    id: `${keyof rowType}` | "actions";
    label: string;
    sortable: boolean;
  };

  let actions =
    user?.permissions["users"].includes("read") &&
    user?.permissions["users"].length == 1
      ? null
      : ({ id: "actions", label: "Actions", sortable: false } as columnType);

  const columns = [
    { id: "username", label: "User Name", sortable: true },
    { id: "email", label: "Email", sortable: true },
    { id: "mobile", label: "Mobile", sortable: true },
    { id: "createdAt", label: "CreatedAt", sortable: true },
    { id: "role", label: "Role", sortable: true },
    { id: "status", label: "Status", sortable: false },
  ] as columnType[];

  if (actions) {
    columns.push(actions);
  }

  const headerCellSx = {
    fontWeight: 700,
    color: "#fff",
    backgroundColor: "primary.main",
    "& .MuiTableSortLabel-root": { color: "#fff !important" },
    "& .MuiTableSortLabel-root:hover": { color: "#fff !important" },
    "& .MuiTableSortLabel-icon": {
      color: "#fff !important",
      opacity: "1 !important",
    },
    "& .MuiTableSortLabel-root.Mui-active .MuiTableSortLabel-icon": {
      color: "#fff !important",
      opacity: "1 !important",
    },
  };

  const askDelete = (id: string) =>
    setConfirmDelete({ open: true, id, loading: false });

  const toggleStatus = async (id: string, nextVal: boolean | null) => {
    setPending((p) => ({ ...p, [id]: true }));
    try {
      await axiosapi.put(
        `/users/${id}`,
        { status: nextVal },
        { withCredentials: true }
      );
      toast(SUCCESS, `User ${nextVal ? "activated" : "deactivated"}.`);
    } catch (e) {
      if (isAxiosError(e)) {
        const msg =
          e?.response?.data?.error || e?.message || "Failed to update status";
        toast(ERROR, msg);
      }
    } finally {
      setPending((p) => ({ ...p, [id]: false }));
    }
  };

  return (
    <>
      <Paper sx={{ width: "100%", overflow: "hidden", mt: 1 }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table
            stickyHeader
            size="small"
            sx={{ "& td, & th": { fontSize: "0.88rem" } }}
          >
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id} align="center" sx={headerCellSx}>
                    {col?.sortable ? (
                      <TableSortLabel
                        active={sort === col.id}
                        direction={sort === col.id ? order : "asc"}
                        onClick={() => {
                          if (col.id !== "actions") handleSort(col.id);
                        }}
                        sx={{
                          color: "#fff !important",
                          "& .MuiTableSortLabel-icon": {
                            color: "#fff !important",
                            opacity: "1 !important",
                          },
                        }}
                      >
                        {col.label}
                      </TableSortLabel>
                    ) : (
                      col.label
                    )}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {sortedRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Typography variant="body2" color="text.secondary">
                      No users found
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                sortedRows.map((row, rowIndex) => {
                  const checked = row.status === true;
                  const computedKey =
                    row.id ??
                    row.email ??
                    `${row.username ?? "user"}-${row.createdAt ?? rowIndex}` ;

                  return (
                    <TableRow key={computedKey} hover>
                      {columns.map((col) => {
                        if (
                          col.id === "actions" &&
                          !(
                            user?.permissions["users"].includes("read") &&
                            user?.permissions["users"].length == 1
                          )
                        ) {
                          return (
                            <TableCell key={col.id} align="center">
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                  gap: 1,
                                }}
                              >
                                {user?.permissions["users"].includes(
                                  "write"
                                ) ? (
                                  <IconButton
                                    size="small"
                                    color="primary"
                                    onClick={() =>
                                      router.push(`/users/edit/${row.id}`)
                                    }
                                  >
                                    <EditOutlinedIcon fontSize="small" />
                                  </IconButton>
                                ) : null}

                                {user?.role === "superadmin" &&
                                user?.permissions["users"].includes(
                                  "delete"
                                ) ? (
                                  <IconButton
                                    size="small"
                                    color="error"
                                    onClick={() => askDelete(row.id)}
                                  >
                                    <DeleteOutlineIcon fontSize="small" />
                                  </IconButton>
                                ) : null}
                              </Box>
                            </TableCell>
                          );
                        }

                        if (col.id === "status") {
                          return (
                            <TableCell key={col.id} align="center">
                              <Tooltip
                                title={checked ? "Active" : "Inactive"}
                                arrow
                              >
                                <span>
                                  <Switch
                                    checked={checked}
                                    onChange={(e) =>
                                      setConfirmToggle({
                                        open: true,
                                        id: row.id,
                                        nextVal: e.target.checked,
                                        loading: false,
                                      })
                                    }
                                    disabled={
                                      !!pending[row.id] || confirmToggle.open
                                    }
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
                                </span>
                              </Tooltip>
                            </TableCell>
                          );
                        }

                        if (col.id === "createdAt") {
                          return (
                            <TableCell key={col.id} align="center">
                              {row.createdAt
                                ? new Date(row.createdAt).toLocaleDateString()
                                : "-"}
                            </TableCell>
                          );
                        }

                        return (
                          <TableCell key={col.id} align="center">
                            {col.id !== "actions" && row[col.id]}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <TablePagination
            component="div"
            rowsPerPageOptions={[2,5, 10, 25, 100]}
            count={length}
            rowsPerPage={rowsPerPage || 10}
            page={page}
            onPageChange={(_, newPage) => pageSetter(newPage)}
            onRowsPerPageChange={(e) =>
              rowsPerPageSetter(parseInt(e.target.value, 10))
            }
            labelRowsPerPage=""
          />
        </Box>
      </Paper>

      <Dialog
        open={confirmDelete.open}
        onClose={() =>
          !confirmDelete.loading &&
          setConfirmDelete({ open: false, id: "", loading: false })
        }
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete user?</DialogTitle>
        <DialogContent>
          This will <strong>mark the user as deleted</strong>. They won’t appear
          in the list anymore.
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setConfirmDelete({ open: false, id: "", loading: false })
            }
            disabled={confirmDelete.loading}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={async () => {
              setConfirmDelete((c) => ({ ...c, loading: true }));
              try {
                onDelete(confirmDelete.id);
              } catch (e) {
                if (isAxiosError(e)) {
                  const msg =
                    e?.response?.data?.error ||
                    e?.message ||
                    "Failed to delete user";
                  toast(ERROR, msg);
                }
              } finally {
                setConfirmDelete({ open: false, id: "", loading: false });
              }
            }}
            disabled={confirmDelete.loading}
          >
            {confirmDelete.loading ? "Deleting..." : "Mark as Deleted"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmToggle.open}
        onClose={() =>
          !confirmToggle.loading &&
          setConfirmToggle({
            open: false,
            id: "",
            nextVal: null,
            loading: false,
          })
        }
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          {confirmToggle.nextVal === false
            ? "User is getting deactivated, are you sure?"
            : "User is getting activated, are you sure?"}
        </DialogTitle>
        <DialogActions sx={{ p: 2 }}>
          <Button
            variant="outlined"
            onClick={() =>
              setConfirmToggle({
                open: false,
                id: "",
                nextVal: null,
                loading: false,
              })
            }
            disabled={confirmToggle.loading}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={async () => {
              setConfirmToggle((c) => ({ ...c, loading: true }));
              try {
                await toggleStatus(confirmToggle.id, confirmToggle.nextVal);
              } finally {
                setConfirmToggle({
                  open: false,
                  id: "",
                  nextVal: null,
                  loading: false,
                });
              }
            }}
            disabled={confirmToggle.loading}
            sx={{
              bgcolor: "grey.800",
              color: "common.white",
              "&:hover": { bgcolor: "grey.900" },
            }}
          >
            {confirmToggle.loading ? "Updating..." : "Yes, proceed"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UsersTable;

// src/components/Categories/CategoryTable.jsx
import React, { useContext } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TablePagination,
  Typography,
  Box,
  Switch,
  TableSortLabel,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { userContext } from "../_context/UserProvider";
import { useRouter } from "next/navigation";
import { CategoryTableType } from "../_types/categoryTableType";

const CategoryTable = ({
  categories,
  page,
  rowsPerPage,
  pageSetter,
  rowsPerPageSetter,
  length = 0,
  onEdit,
  onDelete,
  onToggle,
  loading = false,
  sort,
  order,
  onSort,
}:CategoryTableType) => {
  const noData = categories.length === 0 && !loading;
    const cntxt = useContext(userContext);
   const user = cntxt ? cntxt.user : null;
const router = useRouter()
  const headerCellSx = {
    fontWeight: 700,
    color: "text.primary",
    backgroundColor: "background.default",
    "& .MuiTableSortLabel-root": { color: "#fff !important" },
    "& .MuiTableSortLabel-root:hover": { color: "#fff !important" },
    "& .MuiTableSortLabel-root.Mui-active": { color: "#fff !important" },
    "& .MuiTableSortLabel-icon": { color: "#fff !important", opacity: 1 },
    "& .MuiTableSortLabel-iconDirectionAsc": { color: "#fff !important" },
    "& .MuiTableSortLabel-iconDirectionDesc": { color: "#fff !important" },
  };

  const sortableHeader = (field : string, label:string) =>(
    <TableCell align="center" sx={headerCellSx}>
      <TableSortLabel
        active={sort === field}
        direction={sort === field ? order : "asc"}
        onClick={() => onSort && onSort(field)}
      >
        {label}
      </TableSortLabel>
    </TableCell>
  );

  return (
    <Paper sx={{ width: "100%", overflow: "hidden", mt: 1 }}>
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table
          stickyHeader
          size="small"
          sx={{ "& th, & td": { fontSize: "0.92rem", py: 1 } }}
        >
          <TableHead>
            <TableRow>
              {sortableHeader("name", "Name")}
              {sortableHeader("description", "Description")}
              {sortableHeader("createdAt", "CreatedAt")}
              <TableCell align="center" sx={headerCellSx}>
                Status
              </TableCell>
              {!(user?.permissions["categories"].includes("read") &&
              user?.permissions["categories"].length == 1) ? (
                <TableCell align="center" sx={headerCellSx}>
                  Actions
                </TableCell>
              ) : null}
            </TableRow>
          </TableHead>

          <TableBody>
            {noData ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No categories found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              categories.map((cat) => {
                const id =  cat.id;
                const checked = !!cat.status;
                return (
                  <TableRow key={id} hover>
                    <TableCell align="center">{cat.name}</TableCell>
                    <TableCell align="center">
                      {cat.description || "-"}
                    </TableCell>
                    <TableCell align="center">
                      {cat.createdAt
                        ? new Date(cat.createdAt).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: "flex", justifyContent: "center" }}>
                        <Switch
                          size="small"
                          checked={checked}
                          onChange={() => onToggle && onToggle(id, !checked)}
                          disabled={loading}
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: "grey.800",
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                              { backgroundColor: "grey.800" },
                          }}
                          inputProps={{
                            "aria-label": "toggle category status",
                          }}
                        />
                      </Box>
                    </TableCell>
                    {!(user?.permissions["categories"].includes("read") &&
                    user?.permissions["categories"].length == 1) ? (
                      <TableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 1,
                          }}
                        >
                          {user?.permissions["categories"].includes("read") ? (
                            <IconButton
                              color="primary"
                              onClick={() => onEdit && onEdit(id)}
                            >
                              <EditIcon />
                            </IconButton>
                          ) : null}

                          {user?.permissions["categories"].includes(
                            "delete"
                          ) ? (
                            <IconButton
                              color="error"
                              onClick={() => onDelete && onDelete(id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          ) : null}
                        </Box>
                      </TableCell>
                    ) : null}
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
          rowsPerPage={rowsPerPage || 5}
          page={page}
          onPageChange={(_, newPage) => pageSetter(newPage)}
          onRowsPerPageChange={(e) =>
            rowsPerPageSetter(parseInt(e.target.value, 10))
          }
          labelRowsPerPage=""
        />
      </Box>
    </Paper>
  );
};

export default CategoryTable;

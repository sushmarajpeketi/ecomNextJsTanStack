import { RolesType } from "./RolesType";

export type RolesTableType = {
  roles: RolesType[];
  page: number;                                
  rowsPerPage: number;    
   pageSetter:(newPage: number) => void,
  rowsPerPageSetter:(newRows: number) => void,                     
//   setPage: (page: number) => void;             
//   setRowsPerPage: (rows: number) => void;     
  length?: number;                             
  loading?: boolean;                           
  sort?: string;                               
  order?: "asc" | "desc";                      
  onSort?: (field: string, order?: "asc" | "desc") => void;
  onToggle?: (id: string, nextVal: boolean) => void
  onView?:(id: string) => void;
  onEdit?: (id: string) => void
};

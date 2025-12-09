import { ProductType } from "./productType"

export type ProductsTableType = {
    products: ProductType[]
    page: number
    rowsPerPage: number
    pageSetter: (newPage: any) => void
    rowsPerPageSetter: (newRows: any) => void
    length: number;
    onEdit:  (id: any) => any
    onDelete: (id: any) => void
    loading: boolean;
    sort: string;
    order: "asc"|"desc";
    onSort: (field: any) => void
    onToggle:(id: any, nextVal: any) => void
}
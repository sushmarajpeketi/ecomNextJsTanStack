import { CategoryType } from "./categoryType"

export type CategoryTableType = {

     categories : CategoryType[],
  page:number,
  rowsPerPage:number,
  pageSetter : React.Dispatch<React.SetStateAction<number>>,
  rowsPerPageSetter:(newRows: number) => void,
  length :number,
  onEdit:(id: string) => void,
  onDelete:(id: string) => void,
  onToggle:(id: string, nextVal: boolean) => void,
  loading:boolean,
  sort:string,
  order:"asc" | "desc",
  onSort:(field: string) => void

}